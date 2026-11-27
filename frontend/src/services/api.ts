import type { Prediction } from '../types'
export const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
export type ApiErrorKind = 'network' | 'model' | 'invalid' | 'server'
export class ApiError extends Error {
  constructor(message: string, public kind: ApiErrorKind) { super(message) }
}
export async function predict(file: File): Promise<Prediction> {
  const fd = new FormData(); fd.append('file', file)
  let r: Response
  try { r = await fetch(`${API}/api/predict`, { method: 'POST', body: fd }) }
  catch { throw new ApiError(`Cannot reach the backend at ${API}. Check that it is running and on the same Wi‑Fi.`, 'network') }
  if (r.status === 503) throw new ApiError('AI analysis unavailable — the disease detection model has not been connected yet.', 'model')
  if (!r.ok) {
    const j = await r.json().catch(() => ({}))
    throw new ApiError(j.detail ?? 'Analysis failed.', r.status === 400 ? 'invalid' : 'server')
  }
  return r.json()
}
