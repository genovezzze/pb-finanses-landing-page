import type { Metadata } from 'next'
import Quiz from '@/components/sections/Quiz'

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const en = params.locale === 'en'
  return {
    title: en
      ? 'Is your accounting costing you too much? | PB Finanses'
      : 'Vai tava grāmatvedība tev maksā par daudz? | PB Finanses',
    description: en
      ? '7 questions, 2 minutes: find out whether your accounting works for you or costs you too much. Personal analysis and a free consultation.'
      : '7 jautājumi, 2 minūtes, uzzini, vai tava grāmatvedība strādā tavā labā vai tev izmaksā par daudz. Personīga analīze un bezmaksas konsultācija.',
    // Funnel landing for video traffic, keep it out of the index so it does not
    // compete with the real content pages.
    robots: { index: false, follow: false },
  }
}

export default function TestsPage() {
  return (
    <main>
      <Quiz />
    </main>
  )
}
