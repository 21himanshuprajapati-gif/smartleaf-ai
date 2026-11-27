import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import type { Prediction } from '../types'
import ConfidenceMeter from './ConfidenceMeter'
export default function ResultCard({ r, image }: { r: Prediction; image?: string }) {
  return (
    <motion.section initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="glass space-y-5 p-5" aria-live="polite">
      {image && <img src={image} alt="Analysed leaf" className="max-h-64 w-full rounded-2xl object-cover" />}
      <div className="flex items-center gap-5">
        <ConfidenceMeter value={r.confidence} />
        <div className="min-w-0">
          {r.plant && <p className="text-sm text-sage">{r.plant}</p>}
          <h2 className="font-display text-2xl">{r.disease}</h2>
          <span className={`mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm ${r.healthy ? 'bg-leaf/20 text-mint' : 'bg-coral/20 text-coral'}`}>
            {r.healthy ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}{r.healthy ? 'Healthy' : 'Disease detected'}
          </span>
        </div>
      </div>
      {r.description && <p className="text-sage">{r.description}</p>}
      {r.care_recommendations.length > 0 && (
        <details open className="rounded-2xl bg-white/5 p-4"><summary className="cursor-pointer font-medium">Recommended care</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sage">{r.care_recommendations.map(c => <li key={c}>{c}</li>)}</ul></details>
      )}
      <details className="rounded-2xl bg-white/5 p-4"><summary className="cursor-pointer font-medium">Model information</summary>
        <p className="mt-2 text-sm text-sage">Model: {r.model_name}. Confidence is the model’s own probability for its top class, not a guarantee.</p></details>
      <p className="flex gap-2 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-3 text-sm text-yellow-100"><Info size={18} className="shrink-0" />AI results are preliminary and not a substitute for laboratory diagnosis.</p>
    </motion.section>
  )
}
