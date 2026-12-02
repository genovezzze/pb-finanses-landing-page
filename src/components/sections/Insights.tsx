import { useTranslations, useLocale } from 'next-intl'
import { NewsCard } from '@/components/sections/NewsCards'
import type { NewsItem } from '@/lib/news'

// Homepage block: only the latest post, played large. The rest live on /jaunumi.
export default function Insights() {
  const t = useTranslations('insights')
  const locale = useLocale()
  const [featured] = t.raw('items') as NewsItem[]

  if (!featured) return null

  return (
    <section
      id="insights"
      style={{ background: 'var(--color-linen-tint)', padding: '36px 0 48px' }}
    >
      <div className="section-wrap insights-wrap">
        <div>
          <div className="insights-head">
            <h2 className="insights-heading">{t('title')}</h2>
            <a href={`/${locale}/jaunumi`} className="insights-all">
              {t('all')}
            </a>
          </div>
        </div>

        <div>
          <NewsCard item={featured} locale={locale} readMoreText={t('readMore')} featured />
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .insights-wrap { max-width: 1672px; }
        .insights-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 30px;
        }
        .insights-heading {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(26px, 2.6vw, 36px);
          color: var(--color-ink-black);
          letter-spacing: -0.02em;
        }
        .insights-all {
          font-family: var(--font-body);
          font-size: 17px;
          font-weight: 500;
          color: var(--color-gilt);
          text-decoration: none;
          white-space: nowrap;
        }
        .insights-all:hover { text-decoration: underline; }
      `,
        }}
      />
    </section>
  )
}
