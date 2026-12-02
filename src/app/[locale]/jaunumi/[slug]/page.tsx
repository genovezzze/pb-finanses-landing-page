import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { coverFor, type NewsBlock, type NewsItem } from '@/lib/news'
import { NewsGrid } from '@/components/sections/NewsCards'
import lv from '@/i18n/messages/lv.json'
import { blurFor } from '@/lib/blur'

const SITE_URL = 'https://www.pbfinanses.lv'

// Slugs are shared across locales, so the Latvian list is the source of truth.
export function generateStaticParams() {
  const slugs = (lv.insights.items as { slug: string }[]).map((i) => i.slug)
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

async function getItem(locale: string, slug: string) {
  const t = await getTranslations({ locale, namespace: 'insights' })
  const item = (t.raw('items') as NewsItem[]).find((i) => i.slug === slug)
  return { t, item }
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string }
}): Promise<Metadata> {
  const { locale, slug } = params
  const { item } = await getItem(locale, slug)
  if (!item) return {}
  const url = `/${locale}/jaunumi/${slug}`
  return {
    title: `${item.title} | PB Finanses`,
    description: item.excerpt,
    alternates: {
      canonical: url,
      languages: {
        lv: `/lv/jaunumi/${slug}`,
        en: `/en/jaunumi/${slug}`,
        'x-default': `/lv/jaunumi/${slug}`,
      },
    },
    openGraph: {
      title: item.title,
      description: item.excerpt,
      url: `${SITE_URL}${url}`,
      siteName: 'PB Finanses',
      type: 'article',
      images: [coverFor(item)],
    },
  }
}

function Block({ block }: { block: NewsBlock }) {
  if (typeof block === 'string') return <p>{block}</p>
  if ('h' in block) return <h2>{block.h}</h2>
  if ('stats' in block)
    return (
      <div className="article-stats">
        {block.stats.map((s) => (
          <div key={s.label} className="article-stat">
            <span className="article-stat-value">{s.value}</span>
            <span className="article-stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    )
  return (
    <ul>
      {block.list.map((li) => (
        <li key={li}>{li}</li>
      ))}
    </ul>
  )
}

export default async function NewsArticlePage({
  params,
}: {
  params: { locale: string; slug: string }
}) {
  const { locale, slug } = params
  setRequestLocale(locale)
  const { t, item } = await getItem(locale, slug)
  if (!item) notFound()
  const others = (t.raw('items') as NewsItem[]).filter((i) => i.slug !== slug).slice(0, 3)

  return (
    <main className="article-page">
      {/* Light grey band; the cover photo below is pulled up into it. */}
      <header className="article-hero">
        <div className="section-wrap article-wrap">
          <a href={`/${locale}/jaunumi`} className="article-back">
            ← {t('back')}
          </a>
          <span className="eyebrow">{item.tag}</span>
          <h1 className="article-title">{item.title}</h1>
          <p className="article-meta">
            {item.readTime} <span>|</span> {item.date}
          </p>
        </div>
      </header>

      <div className="section-wrap article-wrap">
        <div className="article-cover">
          <Image
            src={coverFor(item)} {...blurFor(coverFor(item))}
            alt={item.title}
            fill
            priority
            sizes="(max-width: 1240px) calc(100vw - 40px), 1200px"
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="article-layout">
          <div className="article-body">
            {item.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {item.source && (
              <p className="article-source">
                <a href={item.source} target="_blank" rel="noopener noreferrer">
                  {t('source')} ↗
                </a>
              </p>
            )}
          </div>

          {item.summary && item.summary.length > 0 && (
            <aside className="article-aside">
              <div className="article-summary">
                <span className="eyebrow">{t('summaryTitle')}</span>
                <ul>
                  {item.summary.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>

      <section className="article-more">
        <div className="section-wrap article-more-wrap">
          <div className="article-more-head">
            <h2 className="article-more-title">{t('moreTitle')}</h2>
            <a href={`/${locale}/jaunumi`} className="article-more-all">
              {t('all')}
            </a>
          </div>
          <NewsGrid items={others} locale={locale} readMoreText={t('readMore')} />
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .article-page { background: var(--color-canvas-white); }
        .article-wrap { max-width: 1240px; }

        /* ── Hero ── */
        .article-hero {
          background: var(--color-linen-tint);
          color: var(--color-ink-black);
          padding: clamp(28px, 3.5vw, 48px) 0 clamp(120px, 14vw, 200px);
        }
        .article-hero .article-wrap {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .article-back {
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 500;
          color: var(--color-gilt);
          text-decoration: none;
          margin-bottom: clamp(28px, 3.5vw, 48px);
          transition: color 0.2s ease;
        }
        .article-back:hover { text-decoration: underline; }
        .article-title {
          max-width: 28ch;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(30px, 3.6vw, 52px);
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--color-ink-black);
          margin: 20px 0 18px;
        }
        .article-meta {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--color-gilt-dark);
        }
        .article-meta span { opacity: 0.5; margin: 0 2px; }

        /* ── Cover, pulled up into the hero ── */
        .article-cover {
          position: relative;
          aspect-ratio: 1.9 / 1;
          border-radius: 8px;
          overflow: hidden;
          background: var(--color-parchment-wash);
          margin-top: calc(-1 * clamp(90px, 11vw, 160px));
          box-shadow: 0 30px 60px -34px rgba(12,10,7,0.35);
        }

        /* ── Body + sticky summary ── */
        .article-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 340px;
          gap: clamp(40px, 5vw, 80px);
          align-items: start;
          padding: clamp(40px, 5vw, 64px) 0 clamp(48px, 6vw, 80px);
        }
        .article-body {
          max-width: 760px;
          font-family: var(--font-body);
          font-size: clamp(16px, 1.2vw, 18px);
          line-height: 1.75;
          color: var(--color-graphite);
        }
        .article-body > p { margin: 0 0 1.1em; }
        .article-body > p:first-child {
          font-size: clamp(19px, 1.5vw, 22px);
          line-height: 1.55;
          color: var(--color-ink-black);
        }
        .article-body h2 {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(20px, 1.8vw, 26px);
          line-height: 1.25;
          letter-spacing: -0.01em;
          color: var(--color-ink-black);
          margin: 1.8em 0 0.8em;
        }
        .article-body ul {
          margin: 0 0 1.4em;
          padding-left: 1.2em;
        }
        .article-body li { margin-bottom: 0.6em; }
        .article-body li::marker { color: var(--color-gilt); }

        .article-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 14px;
          margin: 0 0 1.6em;
        }
        .article-stat {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 22px 22px 20px;
          border-radius: 8px;
          background: var(--color-linen-tint);
        }
        .article-stat-value {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(38px, 3.6vw, 52px);
          line-height: 1;
          letter-spacing: -0.03em;
          color: var(--color-gilt);
        }
        .article-stat-label {
          font-size: 14px;
          line-height: 1.45;
          color: var(--color-graphite);
        }

        .article-source { margin-top: 2em; }
        .article-source a {
          font-weight: 500;
          color: var(--color-gilt);
          text-decoration: none;
        }
        .article-source a:hover { text-decoration: underline; }

        .article-aside {
          position: sticky;
          top: 96px;
        }
        .article-summary {
          padding: 26px 26px 10px;
          border-radius: 8px;
          background: var(--color-linen-tint);
        }
        .article-summary ul {
          list-style: none;
          margin: 18px 0 0;
          padding: 0;
        }
        .article-summary li {
          position: relative;
          padding: 14px 0 14px 22px;
          border-top: 1px solid var(--color-parchment-rule);
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.5;
          color: var(--color-ink-black);
        }
        .article-summary li:first-child { border-top: 0; padding-top: 0; }
        .article-summary li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 22px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--color-gilt);
        }
        .article-summary li:first-child::before { top: 8px; }

        /* ── More posts ── */
        .article-more {
          background: var(--color-linen-tint);
          padding: clamp(48px, 6vw, 88px) 0 clamp(64px, 7vw, 104px);
        }
        .article-more-wrap { max-width: 1672px; }
        .article-more-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 24px;
        }
        .article-more-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(26px, 2.6vw, 36px);
          letter-spacing: -0.02em;
          color: var(--color-ink-black);
          margin: 0;
        }
        .article-more-all {
          font-family: var(--font-body);
          font-size: 17px;
          font-weight: 500;
          color: var(--color-gilt);
          text-decoration: none;
          white-space: nowrap;
        }
        .article-more-all:hover { text-decoration: underline; }

        @media (max-width: 960px) {
          .article-layout { grid-template-columns: 1fr; }
          .article-aside { position: static; order: -1; }
        }
        @media (max-width: 640px) {
          .article-stats { grid-template-columns: repeat(2, 1fr); }
          .article-more-head { flex-direction: column; gap: 10px; }
          .article-cover { border-radius: 8px; }
        }
      `,
        }}
      />
    </main>
  )
}
