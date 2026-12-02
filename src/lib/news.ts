import fs from 'fs'
import path from 'path'

export type NewsBlock =
  | string
  | { h: string }
  | { list: string[] }
  | { stats: { value: string; label: string }[] }

export type NewsItem = {
  slug: string
  cover: string
  source?: string
  date: string
  tag: string
  title: string
  excerpt: string
  readTime: string
  summary?: string[]
  body: NewsBlock[]
}

const FALLBACK_COVER = '/images/strategy-chess.webp'

// Until a post's own photo is dropped into /public, show a neutral cover
// instead of a broken image.
// Any of the common extensions is accepted for the same base name.
export function coverFor(item: NewsItem) {
  const base = item.cover.replace(/\.(jpe?g|png|webp)$/i, '')
  for (const ext of ['.webp', '.jpg', '.jpeg', '.png']) {
    if (fs.existsSync(path.join(process.cwd(), 'public', base + ext))) return base + ext
  }
  return FALLBACK_COVER
}
