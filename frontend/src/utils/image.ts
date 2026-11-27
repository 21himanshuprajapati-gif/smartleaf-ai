export const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp']
export const MAX_MB = 8
export function validate(f: File): string | null {
  if (!ACCEPTED.includes(f.type)) return 'Unsupported file. Use a JPG, PNG or WEBP image.'
  if (f.size > MAX_MB * 1024 * 1024) return `Image is larger than ${MAX_MB} MB.`
  return null
}
export async function thumb(f: File, size = 160): Promise<string> {
  const bmp = await createImageBitmap(f)
  const s = size / Math.max(bmp.width, bmp.height)
  const c = document.createElement('canvas'); c.width = bmp.width * s; c.height = bmp.height * s
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.7)
}
