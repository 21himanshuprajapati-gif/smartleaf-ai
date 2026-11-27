export const tone = (c: number) => (c >= 0.8 ? '#55D68A' : c >= 0.5 ? '#F5C451' : '#F2796B')
export default function ConfidenceMeter({ value }: { value: number }) {
  const r = 52, len = 2 * Math.PI * r
  return (
    <div className="relative h-32 w-32" role="img" aria-label={`Confidence ${(value * 100).toFixed(1)} percent`}>
      <svg viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#ffffff18" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={tone(value)} strokeWidth="10" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - value)} style={{ transition: 'stroke-dashoffset 1s' }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-2xl font-bold">{(value * 100).toFixed(1)}%</div>
    </div>
  )
}
