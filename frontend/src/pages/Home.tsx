import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cpu, FlaskConical, ScanLine } from 'lucide-react'
const Leaf3D = lazy(() => import('../components/Leaf3D'))
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const tech = [
  [ScanLine, 'Computer vision', 'The model looks at colour, texture and spots on your leaf photo.'],
  [Cpu, 'Real trained model', 'Predictions come only from a connected classifier. No model, no result.'],
  [FlaskConical, 'Lab verification', 'Compare AI predictions with laboratory results and see how often they agree.'],
] as const
export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">Detect. Diagnose. Protect.</h1>
          <p className="mt-4 max-w-md text-lg text-sage">AI-powered plant health analysis that helps you identify leaf diseases and discover smarter ways to care for your plants.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/scanner" className="btn-primary">Scan a Leaf</Link>
            <button className="btn-ghost" onClick={() => document.getElementById('technology')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })}>Explore Technology</button>
          </div>
          <p className="mt-6 italic text-leaf">“Give every leaf a smarter future.”</p>
        </motion.div>
        <div className="h-80 md:h-[28rem]" aria-hidden><Suspense fallback={null}><Leaf3D /></Suspense></div>
      </section>
      <section id="technology" className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-6 font-display text-3xl">Technology</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {tech.map(([I, t, d]) => <div key={t} className="glass p-5"><I className="mb-3 text-leaf" /><h3 className="text-lg font-medium">{t}</h3><p className="mt-1 text-sage">{d}</p></div>)}
        </div>
      </section>
    </>
  )
}
