import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useStored } from '../hooks/useStored'
import type { Verification } from '../types'

const empty = { sampleId: '', plant: '', aiDisease: '', aiConfidence: '', labDiagnosis: '', method: '', lab: '', date: '', notes: '' }
const norm = (s: string) => s.toLowerCase().replace(/[_\s]+/g, ' ').trim()
const fields: [keyof typeof empty, string, string?][] = [
  ['sampleId', 'Sample ID'], ['plant', 'Plant species'], ['aiDisease', 'AI-predicted disease'], ['aiConfidence', 'AI confidence (%)', 'number'],
  ['labDiagnosis', 'Laboratory-confirmed diagnosis'], ['method', 'Lab testing method'], ['lab', 'Laboratory name'], ['date', 'Verification date', 'date'],
]
export default function VerificationPage() {
  const [rows, setRows] = useStored<Verification[]>('smartleaf.verifications', [])
  const [f, setF] = useState(empty)
  const agree = (v: Verification) => norm(v.aiDisease) === norm(v.labDiagnosis)
  const n = rows.length, ok = rows.filter(agree).length
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setRows([{ id: crypto.randomUUID(), ...f }, ...rows]); setF(empty)
  }
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <h1 className="font-display text-3xl">AI vs Laboratory Verification</h1>
      <div className="grid grid-cols-3 gap-3 text-center">
        {[['Verified samples', n], ['Agreement', n ? `${((ok / n) * 100).toFixed(0)}%` : '—'], ['Disagreements', n - ok]].map(([l, v]) => (
          <div key={l as string} className="glass p-4"><p className="text-2xl font-bold text-mint">{v}</p><p className="text-xs text-sage">{l}</p></div>
        ))}
      </div>
      {n === 0
        ? <p className="glass p-5 text-sage">No verified samples yet. Add laboratory results to begin evaluating the model.</p>
        : n < 30 && <p className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-3 text-sm text-yellow-100">Small sample ({n} verified). Treat these figures as indicative only, not as the model’s true accuracy.</p>}
      <form onSubmit={submit} className="glass grid gap-3 p-5 sm:grid-cols-2">
        {fields.map(([k, l, t]) => (
          <label key={k} className="text-sm text-sage">{l}
            <input required className="field mt-1" type={t ?? 'text'} min={t === 'number' ? 0 : undefined} max={t === 'number' ? 100 : undefined} step="any" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></label>
        ))}
        <label className="text-sm text-sage sm:col-span-2">Notes<textarea className="field mt-1" rows={2} value={f.notes} onChange={e => setF({ ...f, notes: e.target.value })} /></label>
        <button className="btn-primary sm:col-span-2">Save verification</button>
      </form>
      {n > 0 && (
        <div className="glass overflow-x-auto p-2">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="text-sage"><tr><th className="p-2">Sample</th><th>Plant</th><th>AI</th><th>Lab</th><th>Result</th><th /></tr></thead>
            <tbody>{rows.map(v => (
              <tr key={v.id} className="border-t border-white/10">
                <td className="p-2">{v.sampleId}</td><td>{v.plant}</td><td>{v.aiDisease} ({v.aiConfidence}%)</td><td>{v.labDiagnosis}<span className="block text-xs text-sage/70">{v.method}, {v.lab}</span></td>
                <td className={agree(v) ? 'text-mint' : 'text-coral'}>{agree(v) ? 'Agree' : 'Disagree'}</td>
                <td><button aria-label="Delete record" className="p-2" onClick={() => setRows(rows.filter(x => x.id !== v.id))}><Trash2 size={16} /></button></td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
    </div>
  )
}
