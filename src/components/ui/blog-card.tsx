import Image from 'next/image'
import { cn } from '@/lib/utils'
import { blurFor } from '@/lib/blur'

// Blog cards adapted from the 21st.dev "blog-3" block to the site palette.
// Plain markup (no shadcn Card/Badge/Avatar) so they render on the server.

export type BlogCardData = {
  href: string
  category: string
  title: string
  excerpt: string
  image: string
  date: string
  readTime: string
  author: { name: string; image?: string; initials: string }
}

function ClockIcon() {
  return (
    <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function ReadTime({ value, small = false }: { value: string; small?: boolean }) {
  return (
    <span
      className={cn(
        'absolute right-3 top-3 z-[1] flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 font-medium text-ink-black backdrop-blur-sm',
        small ? 'text-[11px]' : 'right-4 top-4 text-xs',
      )}
    >
      <ClockIcon />
      {value}
    </span>
  )
}

function Author({ author, date, small = false }: { author: BlogCardData['author']; date: string; small?: boolean }) {
  const size = small ? 32 : 36
  return (
    <div className="flex items-center gap-3">
      <span
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-parchment-rule bg-linen-tint text-xs font-semibold text-gilt"
        style={{ width: size, height: size }}
      >
        {author.image ? (
          <Image src={author.image} {...blurFor(author.image)} alt={author.name} fill sizes={`${size}px`} className="object-cover" style={{ objectPosition: 'center 40%' }} />
        ) : (
          author.initials
        )}
      </span>
      <div className={cn('min-w-0 font-[family-name:var(--font-body)]', small ? 'text-xs' : 'text-sm')}>
        <p className="truncate font-medium text-ink-black">{author.name}</p>
        <p className="text-gilt-dark">{date}</p>
      </div>
    </div>
  )
}

const card =
  'group relative overflow-hidden rounded-lg border border-parchment-rule bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(12,10,7,0.28)]'
const photo = 'object-cover grayscale transition-all duration-300 group-hover:grayscale-0'

export function FeaturedPostCard({
  post,
  readMoreText,
  priority = false,
}: {
  post: BlogCardData
  readMoreText: string
  priority?: boolean
}) {
  return (
    <article className={cn(card, 'md:grid md:grid-cols-2')}>
      <a href={post.href} className="absolute inset-0 z-10" aria-label={post.title} />
      <div className="relative aspect-video overflow-hidden bg-linen-tint md:aspect-auto md:h-full md:min-h-[380px]">
        <Image src={post.image} {...blurFor(post.image)} alt={post.title} fill priority={priority} sizes="(max-width: 768px) 100vw, 50vw" className={photo} />
        <ReadTime value={post.readTime} />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
        <span className="w-fit rounded-md bg-gilt px-2.5 py-1 font-[family-name:var(--font-body)] text-xs font-semibold text-white">
          {post.category}
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-[-0.01em] text-ink-black transition-colors group-hover:text-gilt sm:text-3xl">
          {post.title}
        </h2>
        <p className="font-[family-name:var(--font-body)] text-[15px] leading-relaxed text-graphite">{post.excerpt}</p>
        <Author author={post.author} date={post.date} />
        <div>
          <span className="inline-flex items-center rounded-full bg-gilt px-6 py-3 font-[family-name:var(--font-body)] text-[15px] font-medium text-white">
            {readMoreText}
          </span>
        </div>
      </div>
    </article>
  )
}

export function PostCard({ post }: { post: BlogCardData }) {
  return (
    <article className={cn(card, 'flex h-full flex-col')}>
      <a href={post.href} className="absolute inset-0 z-10" aria-label={post.title} />
      <div className="relative aspect-video overflow-hidden bg-linen-tint">
        <Image src={post.image} {...blurFor(post.image)} alt={post.title} fill sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw" className={photo} />
        <ReadTime value={post.readTime} small />
      </div>
      <div className="flex flex-col gap-2 px-5 pt-5">
        <span className="w-fit rounded-md bg-linen-tint px-2.5 py-1 font-[family-name:var(--font-body)] text-xs font-semibold text-ink-black">
          {post.category}
        </span>
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-ink-black transition-colors group-hover:text-gilt">
          {post.title}
        </h3>
      </div>
      <p className="flex-1 px-5 pt-2 font-[family-name:var(--font-body)] text-sm leading-relaxed text-graphite">{post.excerpt}</p>
      <div className="px-5 pb-5 pt-5">
        <Author author={post.author} date={post.date} small />
      </div>
    </article>
  )
}
