'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { PostCard, type BlogCardData } from '@/components/ui/blog-card'

// Category chips + grid for /jaunumi. Data arrives fully resolved from the
// server (covers already checked on disk), so this only filters.
export function NewsFilterGrid({ posts, allLabel }: { posts: BlogCardData[]; allLabel: string }) {
  const categories = [allLabel, ...Array.from(new Set(posts.map((p) => p.category)))]
  const [active, setActive] = useState(allLabel)
  const visible = active === allLabel ? posts : posts.filter((p) => p.category === active)

  return (
    <>
      {categories.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = active === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={cn(
                  'rounded-md border px-4 py-1.5 font-[family-name:var(--font-body)] text-sm font-medium transition-colors',
                  isActive
                    ? 'border-gilt bg-gilt text-white'
                    : 'border-parchment-rule bg-white text-gilt-dark hover:bg-linen-tint hover:text-ink-black',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {visible.map((post) => (
          <PostCard key={post.href} post={post} />
        ))}
      </div>
    </>
  )
}
