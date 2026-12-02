import { FeaturedPostCard, PostCard, type BlogCardData } from '@/components/ui/blog-card'
import { NewsFilterGrid } from '@/components/sections/NewsFilterGrid'
import { coverFor, type NewsItem } from '@/lib/news'

// Every post so far is written by Agnese; a post can override this later.
const DEFAULT_AUTHOR = { name: 'Agnese Pastare', image: '/images/agnese-avatar.webp', initials: 'AP' }

export function toCard(item: NewsItem, locale: string): BlogCardData {
  return {
    href: `/${locale}/jaunumi/${item.slug}`,
    category: item.tag,
    title: item.title,
    excerpt: item.excerpt,
    image: coverFor(item),
    date: item.date,
    readTime: item.readTime,
    author: DEFAULT_AUTHOR,
  }
}

// Shared by the homepage block, /jaunumi and the "read more" block under each
// article, so every list of posts uses the same card.
export function NewsCard({
  item,
  locale,
  readMoreText,
  priority = false,
}: {
  item: NewsItem
  locale: string
  readMoreText: string
  featured?: boolean
  priority?: boolean
}) {
  return <FeaturedPostCard post={toCard(item, locale)} readMoreText={readMoreText} priority={priority} />
}

export function NewsGrid({ items, locale }: { items: NewsItem[]; locale: string; readMoreText?: string }) {
  if (items.length === 0) return null
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-12 md:grid-cols-3">
      {items.map((item) => (
        <PostCard key={item.slug} post={toCard(item, locale)} />
      ))}
    </div>
  )
}

export function NewsFilterList({ items, locale, allLabel }: { items: NewsItem[]; locale: string; allLabel: string }) {
  if (items.length === 0) return null
  return (
    <div className="mt-10 md:mt-12">
      <NewsFilterGrid posts={items.map((i) => toCard(i, locale))} allLabel={allLabel} />
    </div>
  )
}
