import { useEffect, useRef, useState } from 'react'
import { Camera, ImagePlus, Loader2, RefreshCw, ScanLine, Trash2, WifiOff } from 'lucide-react'
import { ApiError, predict } from '../services/api'
import { useStored } from '../hooks/useStored'
import { thumb, validate } from '../utils/image'
import type { Prediction, ScanRecord } from '../types'
import ResultCard from './ResultCard'

export default function Scanner() {
  const video = useRef<HTMLVideoElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const [cam, setCam] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [url, setUrl] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<ApiError | null>(null)
  const [res, setRes] = useState<Prediction | null>(null)
  const [, setHist] = useStored<ScanRecord[]>('smartleaf.history', [])

  const stop = () => { stream.current?.getTracks().forEach(t => t.stop()); stream.current = null; setCam(false) }
  useEffect(() => () => { stream.current?.getTracks().forEach(t => t.stop()) }, [])
  useEffect(() => { if (cam && video.current && stream.current) { video.current.srcObject = stream.current; video.current.play().catch(() => {}) } }, [cam])

  const pick = (f?: File | null) => {
    if (!f) return
    const e = validate(f); if (e) { setMsg(e); return }
    if (url) URL.revokeObjectURL(url)
    setMsg(null); setErr(null); setRes(null); setFile(f); setUrl(URL.createObjectURL(f))
  }
  const clear = () => { if (url) URL.revokeObjectURL(url); setFile(null); setUrl(null); setRes(null); setErr(null) }

  const openCam = async () => {
    setMsg(null)
    if (!navigator.mediaDevices?.getUserMedia) return setMsg('Live camera is unavailable here (phones need HTTPS or localhost). Use “Take photo” or upload instead.')
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      setCam(true)
    } catch (e) {
      setMsg((e as DOMException).name === 'NotAllowedError' ? 'Camera permission was denied. Allow it in your browser settings, or upload a photo.' : 'No usable camera was found. Upload a photo instead.')
    }
  }
  const capture = () => {
    const v = video.current; if (!v) return
    const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight
    c.getContext('2d')!.drawImage(v, 0, 0)
    c.toBlob(b => { if (b) pick(new File([b], 'leaf.jpg', { type: 'image/jpeg' })); stop() }, 'image/jpeg', 0.92)
  }

  const analyze = async () => {
    if (!file) return
    setBusy(true); setErr(null); setRes(null)
    const rec = { id: crypto.randomUUID(), date: new Date().toISOString(), thumb: await thumb(file).catch(() => '') }
    try {
      const r = await predict(file); setRes(r)
      setHist(h => [{ ...rec, status: 'success' as const, result: r }, ...h].slice(0, 50))
    } catch (e) {
      const a = e instanceof ApiError ? e : new ApiError('Unexpected error.', 'server'); setErr(a)
      if (a.kind === 'network') setHist(h => [{ ...rec, status: 'error' as const, error: a.message }, ...h].slice(0, 50))
    } finally { setBusy(false) }
  }

  return (
    <div className="mx-auto max-w-xl space-y-4 px-4 py-6">
      <div className="glass overflow-hidden p-3">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-black/40">
          {cam && <video ref={video} playsInline muted className="h-full w-full object-cover" />}
          {!cam && url && <img src={url} alt="Selected leaf preview" className="h-full w-full object-cover" />}
          {!cam && !url && <div className="grid h-full place-items-center p-6 text-center text-sage"><div><ScanLine className="mx-auto mb-2 text-leaf" size={40} />Open the camera or choose a leaf photo</div></div>}
          {(cam || busy) && <>
            <div className="pointer-events-none absolute inset-6 rounded-[45%_5%_45%_5%] border-2 border-mint/70" />
            <div className="sweep pointer-events-none absolute inset-x-6 h-0.5 bg-mint shadow-[0_0_16px_#9AFFC4]" />
          </>}
        </div>
        <p className="mt-2 text-center text-sm text-sage" role="status">{busy ? 'Analysing leaf…' : cam ? 'Fill the frame with one leaf, in good light.' : url ? 'Ready to analyse.' : 'Waiting for a leaf.'}</p>
      </div>

      {msg && <p role="alert" className="rounded-2xl bg-coral/15 p-3 text-coral">{msg}</p>}

      <div className="grid grid-cols-2 gap-3">
        {cam ? <>
          <button className="btn-primary col-span-2 !min-h-16 text-lg" onClick={capture}><Camera /> Capture</button>
          <button className="btn-ghost col-span-2" onClick={stop}>Cancel</button>
        </> : <>
          <button className="btn-primary" onClick={openCam}><Camera size={20} /> Open camera</button>
          <label className="btn-ghost cursor-pointer"><Camera size={20} /> Take photo<input type="file" accept="image/*" capture="environment" hidden onChange={e => { pick(e.target.files?.[0]); e.target.value = '' }} /></label>
          <label className="btn-ghost col-span-2 cursor-pointer"><ImagePlus size={20} /> Upload from gallery<input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={e => { pick(e.target.files?.[0]); e.target.value = '' }} /></label>
        </>}
        {file && !cam && <>
          <button className="btn-primary col-span-2 !min-h-14 text-lg" disabled={busy} onClick={analyze}>{busy ? <Loader2 className="animate-spin" /> : <ScanLine />} Analyze leaf</button>
          <button className="btn-ghost col-span-2" onClick={clear}><Trash2 size={18} /> Remove image</button>
        </>}
      </div>

      {err && (
        <div role="alert" className="glass space-y-3 border-coral/40 p-5">
          <p className="flex items-center gap-2 font-medium text-coral"><WifiOff size={20} />{err.kind === 'model' ? 'AI model is not connected.' : 'Analysis failed'}</p>
          <p className="text-sage">{err.message}</p>
          <button className="btn-ghost" onClick={analyze}><RefreshCw size={18} /> Retry</button>
        </div>
      )}
      {res && <ResultCard r={res} image={url ?? undefined} />}
    </div>
  )
}
