import { useLocale, useTranslations } from 'next-intl'
import { Reveal } from '@/components/ui/reveal'

type Item = { tag: string; caption: string }

// Marks keyed by the item's tag: the artwork belongs in the code, the words
// stay in the translations. Sources: klutparbiedru.ltrk.lv (official line-art
// emblem on transparency) and the Rotary Brand Center masterbrand signature.
const EMBLEMS: Record<string, { src: string; alt: string }> = {
  LTRK: { src: '/images/logos/ltrk.png', alt: 'Latvijas Tirdzniecibas un rupniecibas kamera' },
  ROTARY: { src: '/images/logos/rotary.svg', alt: 'Rotary' },
}

/**
 * Licence and membership marks: a row of emblems with a caption under each,
 * the way accreditation is shown across this trade - the reader scans the marks
 * first and only then reads what they stand for.
 *
 * The VID licence has no public emblem to borrow, and state heraldry is not
 * ours to reproduce, so it is drawn as a typographic certificate plate rather
 * than faked as a scan. Plain <img> rather than next/image: one mark is an SVG,
 * which the image optimiser refuses without loosening the config for the whole
 * site.
 */
export default function Credentials() {
  const t = useTranslations('credentials')
  const en = useLocale() === 'en'
  const items = t.raw('items') as Item[]

  return (
    <section id="partners" className="credentials">
      <div className="section-wrap credentials-wrap">
        <h2 className="credentials-title">{t('title')}</h2>
        <div className="credentials-grid">
          {items.map((item, i) => {
            const emblem = EMBLEMS[item.tag]
            return (
              <Reveal key={item.tag} variant="up" duration={0.6} delay={i * 0.1}>
                <article className="credential">
                  <div className="credential-mark">
                    {emblem ? (
                      <img className="credential-emblem" src={emblem.src} alt={emblem.alt} width={168} height={80} />
                    ) : (
                      <span className="credential-plate">
                        <span className="credential-plate-top">{en ? 'Licensed' : 'Licencēts'}</span>
                        <span className="credential-plate-main">AGL0000018</span>
                        <span className="credential-plate-rule" aria-hidden="true" />
                        <span className="credential-plate-bottom">{en ? 'SRS · No. 18' : 'VID · Nr. 18'}</span>
                      </span>
                    )}
                  </div>

                  <p className="credential-caption">{item.caption}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .credentials {
          background: var(--color-canvas-white);
          padding: 80px 0 48px;
        }
        .credentials-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px 16px;
          max-width: 840px;
          margin: 0 auto;
        }
        .credentials-wrap { max-width: 1000px; }
        /* A footnote to the page, not a headline: small, muted, no accent. */
        .credentials-title {
          margin: 0 0 22px;
          text-align: center;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--color-gilt-dark);
        }
        .credential { text-align: center; }
        /* One fixed row height for the marks, so a wide lockup, a square logo
           and a plate still leave their captions on the same line. */
        .credential-mark {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 64px;
          margin-bottom: 18px;
        }
        .credential-emblem {
          max-width: 116px;
          max-height: 52px;
          width: auto;
          height: auto;
          opacity: 0.75;
          filter: grayscale(1);
          transition: filter .3s ease, opacity .3s ease;
        }
        /* Grey at rest, colour on hover, like the news photos. */
        .credential:hover .credential-emblem { filter: grayscale(0); opacity: 1; }
        .credential-plate {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          min-width: 140px;
          padding: 7px 14px;
          opacity: 0.85;
          filter: grayscale(1);
          transition: filter .3s ease, opacity .3s ease;
          border: 1px solid rgba(35, 110, 116, 0.38);
          border-radius: 8px;
          background: var(--color-canvas-white);
        }
        .credential-plate-top,
        .credential-plate-bottom {
          font-family: var(--font-body);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--color-stone);
        }
        .credential-plate-main {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 15px;
          letter-spacing: 0.02em;
          color: var(--color-gilt);
        }
        .credential:hover .credential-plate { filter: grayscale(0); opacity: 1; }
        .credential-plate-rule {
          width: 44px;
          height: 1px;
          margin: 4px 0 2px;
          background: rgba(35, 110, 116, 0.35);
        }

        /* Same chip as the stat and section labels, but these captions run to
           two or three lines: a 999px radius would blow the side caps out into
           half-circles, so the family keeps its shape at a fixed 20px. */
        .credential-caption {
          max-width: 30ch;
          margin: 0 auto;
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 400;
          line-height: 1.5;
          color: var(--color-gilt-dark);
          text-align: center;
        }

        @media (max-width: 860px) {
          .credentials-grid { grid-template-columns: 1fr; gap: 28px; }
        }
        @media (max-width: 720px) {
          .credentials { padding: 0 0 48px; }
        }
      `,
        }}
      />
    </section>
  )
}
