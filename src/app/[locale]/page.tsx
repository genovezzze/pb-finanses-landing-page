import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import Credentials from '@/components/sections/Credentials'
import Services from '@/components/sections/Services'
import Sectors from '@/components/sections/Sectors'
import Industries from '@/components/sections/Industries'
import Testimonials from '@/components/sections/Testimonials'
import Insights from '@/components/sections/Insights'
import { Reveal } from '@/components/ui/reveal'
import { setRequestLocale } from 'next-intl/server'

export default function HomePage({ params }: { params: { locale: string } }) {
  // The locale comes from generateStaticParams in the parent layout, so the
  // homepage can be generated once at build time instead of on every request.
  setRequestLocale(params.locale)

  return (
    <main className="home-page">
      <Hero />
      <Reveal variant="up" duration={0.8} className="home-stats">
        <Stats />
      </Reveal>
      <Reveal variant="up" duration={0.8} className="home-services">
        <Services />
      </Reveal>
      <Reveal variant="up" duration={0.8} className="home-sectors">
        <Sectors />
      </Reveal>
      <Reveal variant="up" duration={0.8} className="home-industries">
        <Industries />
      </Reveal>
      {/* -1px pulls the block up over the hairline compositing seam that shows
          where two same-coloured section layers meet. */}
      {/* No entrance animation here: the section ground is linen, and fading it
          in over the white body flashed white before settling to grey. */}
      <div className="home-testimonials">
        <Testimonials compact />
      </div>
      <div className="home-insights">
        <Insights />
      </div>
      <Reveal variant="up" duration={0.8} className="home-credentials">
        <Credentials />
      </Reveal>

      <style dangerouslySetInnerHTML={{ __html: `
        /* Only the homepage spacing rhythm is changed here. Components,
           grids, surfaces and content keep their existing design. */

        /* Landing runs edge to edge: no 1200px column with empty margins,
           just a side gutter so content never touches the screen edge. */
        .home-page .section-wrap,
        .home-page .insights-wrap,
        .home-page .credentials-wrap {
          max-width: none;
          padding-left: clamp(20px, 3vw, 56px);
          padding-right: clamp(20px, 3vw, 56px);
        }
        .home-stats .stats-section {
          padding: 52px 0 26px !important;
        }

        .home-services #services {
          padding-top: 84px !important;
          padding-bottom: 52px !important;
        }
        .home-services #services-header {
          margin-bottom: 24px !important;
        }

        .home-sectors > section {
          padding-top: 48px !important;
          padding-bottom: 88px !important;
        }
        .home-sectors #sectors-title {
          margin-bottom: 30px !important;
        }

        .home-industries #industries {
          padding-top: 104px !important;
          padding-bottom: 68px !important;
        }
        .home-industries .ind-statement {
          margin-bottom: 42px !important;
        }

        /* Credentials run straight into the footer, no rule between them. */
        main.home-page + footer { border-top: none !important; }

        .home-testimonials {
          margin-top: -1px;
        }
        .home-testimonials #testimonials {
          padding-top: 56px !important;
          padding-bottom: 82px !important;
        }
        .home-testimonials .testimonials-head {
          margin-bottom: 30px !important;
        }

        .home-insights #insights {
          padding-top: 92px !important;
          padding-bottom: 54px !important;
        }
        .home-insights #insights .section-wrap > div:first-child > div {
          margin-bottom: 24px !important;
        }

        .home-credentials .credentials {
          padding-top: 160px !important;
          padding-bottom: 120px !important;
        }
        .home-credentials .credentials-title {
          margin-bottom: 44px !important;
        }

        @media (max-width: 768px) {
          .home-stats .stats-section {
            padding: 38px 0 20px !important;
          }
          .home-services #services {
            padding-top: 56px !important;
            padding-bottom: 38px !important;
          }
          .home-sectors > section {
            padding-top: 38px !important;
            padding-bottom: 62px !important;
          }
          .home-industries #industries {
            padding-top: 68px !important;
            padding-bottom: 46px !important;
          }
          .home-testimonials #testimonials {
            padding-top: 46px !important;
            padding-bottom: 64px !important;
          }
          .home-insights #insights {
            padding-top: 66px !important;
            padding-bottom: 42px !important;
          }
          .home-credentials .credentials {
            padding-top: 96px !important;
            padding-bottom: 80px !important;
          }
        }
      ` }} />
    </main>
  )
}
