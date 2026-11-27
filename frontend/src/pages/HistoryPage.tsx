import { useState } from 'react'
import { AlertCircle, Trash2 } from 'lucide-react'
import { useStored } from '../hooks/useStored'
import ResultCard from '../components/ResultCard'
import type { ScanRecord } from '../types'

export default function HistoryPage() {
  const [h, setH] = useStored<ScanRecord[]>('smartleaf.history', [])
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl">Scan History</h1>
        {h.length > 0 && <button className="btn-ghost !min-h-10" onClick={() => confirm('Delete all scans?') && setH([])}>Clear all</button>}
      </div>
      {h.length === 0 && <p className="glass p-6 text-sage">No scans yet. Scans with a real model prediction appear here.</p>}
      {h.map(s => (
        <div key={s.id} className="glass p-3">
          <div className="flex items-center gap-3">
            <button className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={() => setOpen(open === s.id ? null : s.id)} aria-expanded={open === s.id}>
              {s.thumb ? <img src={s.thumb} alt="" className="h-16 w-16 rounded-xl object-cover" /> : <div className="h-16 w-16 rounded-xl bg-white/10" />}
              <div className="min-w-0">
                {s.status === 'success' && s.result
                  ? <><p className="truncate font-medium">{s.result.plant ? `${s.result.plant} — ` : ''}{s.result.disease}</p><p className="text-sm text-sage">{(s.result.confidence * 100).toFixed(1)}% confidence</p></>
                  : <p className="flex items-center gap-1 text-coral"><AlertCircle size={16} />Unsuccessful scan</p>}
                <p className="text-xs text-sage/70">{new Date(s.date).toLocaleString()}</p>
              </div>
            </button>
            <button className="btn-ghost !min-h-11 !px-3" aria-label="Delete scan" onClick={() => setH(h.filter(x => x.id !== s.id))}><Trash2 size={18} /></button>
          </div>
          {open === s.id && <div className="mt-3">{s.result ? <ResultCard r={s.result} image={s.thumb} /> : <p className="text-sage">{s.error}</p>}</div>}
        </div>
      ))}
    </div>
  )
}
