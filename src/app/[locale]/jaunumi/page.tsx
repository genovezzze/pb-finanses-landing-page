import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import PageHero from '@/components/sections/PageHero'
import { NewsCard, NewsFilterList } from '@/components/sections/NewsCards'
import type { NewsItem } from '@/lib/news'

const SITE_URL = 'https://www.pbfinanses.lv'

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const { locale } = params
  const t = await getTranslations({ locale, namespace: 'insights' })

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: `/${locale}/jaunumi`,
      languages: {
        lv: '/lv/jaunumi',
        en: '/en/jaunumi',
        'x-default': '/lv/jaunumi',
      },
    },
    openGraph: {
      title: t('metaTitle'),
      description: t('metaDescription'),
      url: `${SITE_URL}/${locale}/jaunumi`,
      siteName: 'PB Finanses',
      type: 'website',
    },
  }
}

export default async function NewsPage({
  params,
}: {
  params: { locale: string }
}) {
  const { locale } = params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'insights' })
  const [featured, ...rest] = t.raw('items') as NewsItem[]

  return (
    <main>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        image="/images/pricing-documents.webp"
        objectPosition="center 85%"
        imageScale={1.5}
        imageOrigin="left bottom"
      />

      <section className="news-page">
        <div className="section-wrap news-wrap">
          {featured && (
            <NewsCard item={featured} locale={locale} readMoreText={t('readMore')} featured priority />
          )}
          <NewsFilterList items={rest} locale={locale} allLabel={t('filterAll')} />
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .news-page {
          background: var(--color-linen-tint);
          padding: clamp(48px, 6vw, 88px) 0 clamp(64px, 7vw, 104px);
        }
        .news-wrap { max-width: 1672px; }
      `,
        }}
      />
    </main>
  )
}
