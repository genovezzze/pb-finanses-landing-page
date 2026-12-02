'use client'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Reveal } from '@/components/ui/reveal'
import { blurFor } from '@/lib/blur'

export default function Founder({ headerInBanner = false }: { headerInBanner?: boolean }) {
  const t = useTranslations('founder')
  const bio = t.raw('bio') as string[]

  return (
    <section
      id="about"
      className="section-gap"
      style={{ background: 'var(--color-canvas-white)' }}
    >
      <div className="section-wrap">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 80,
            alignItems: 'start',
          }}
        >
          {/* Left: text */}
          <Reveal variant="left">
            <Image
              src="/images/PBFinanses_LOGO_500.png"
            loading="eager"
              alt="PB Finanses"
              width={500}
              height={270}
              style={{ width: 'auto', height: 54, display: 'block', marginBottom: 24 }}
            />
            {!headerInBanner && (
              <>
                <p className="eyebrow" style={{ marginBottom: 20 }}>
                  {t('eyebrow')}
                </p>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'clamp(36px, 4vw, 52px)',
                    color: 'var(--color-ink-black)',
                    letterSpacing: '-0.02em',
                    marginBottom: 8,
                    lineHeight: 1.1,
                  }}
                >
                  {t('name')}
                </h2>
              </>
            )}
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--color-gilt)',
                letterSpacing: '0.04em',
                marginBottom: 24,
              }}
            >
              {t('credentials')}
            </div>
            <div style={{ maxWidth: '62ch', marginBottom: 28 }}>
              {bio.map((paragraph, i) => (
                <p
                  key={paragraph}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 16,
                    color: 'var(--color-graphite)',
                    lineHeight: 1.75,
                    marginTop: i === 0 ? 0 : 16,
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Pull quote */}
            <blockquote
              style={{
                borderLeft: '2px solid var(--color-gilt)',
                paddingLeft: 20,
                margin: '0 0 28px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: 22,
                  color: 'var(--color-ink-black)',
                  lineHeight: 1.4,
                }}
              >
                &ldquo;{t('quote')}&rdquo;
              </p>
            </blockquote>

            <a
              href="mailto:info@pbfinanses.lv"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                fontWeight: 500,
                color: 'var(--color-gilt)',
                textDecoration: 'none',
                letterSpacing: '0.02em',
              }}
            >
              {t('contact')}
            </a>
          </Reveal>

          {/* Right: photo */}
          <Reveal variant="scale" delay={0.1}>
            <div
              style={{
                position: 'relative',
                width: '75%',
                aspectRatio: '1 / 1',
                borderRadius: 2,
                overflow: 'hidden',
                alignSelf: 'start',
                justifySelf: 'center',
                marginTop: 0,
              }}
            >
              <Image
                src="/images/founder-agnese.webp" {...blurFor("/images/founder-agnese.webp")}
                alt="Agnese Pastare"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </Reveal>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        /* Bio text softly fades out toward the bottom, drawing the eye to the CTA */
        .founder-fade {
          position: relative;
          max-height: 250px;
          overflow: hidden;
          margin-bottom: 16px;
          -webkit-mask-image: linear-gradient(to bottom, #000 45%, transparent 96%);
          mask-image: linear-gradient(to bottom, #000 45%, transparent 96%);
        }

        .founder-more {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: var(--color-gilt);
          border: none;
          color: #fff;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.01em;
          text-decoration: none;
          cursor: pointer;
          padding: 12px 22px;
          border-radius: 8px;
          box-shadow: 0 6px 16px -8px rgba(35,110,116,0.5);
          transition: background 0.22s ease, transform 0.22s cubic-bezier(0.16,1,0.3,1), box-shadow 0.22s ease;
        }
        .founder-more:hover {
          background: var(--color-gilt-dark);
          transform: translateY(-2px);
          box-shadow: 0 12px 24px -8px rgba(35,110,116,0.55);
        }
        .founder-more:active {
          transform: translateY(0);
        }
        .founder-more-arrow {
          display: inline-block;
          transition: transform 0.22s cubic-bezier(0.16,1,0.3,1);
        }
        .founder-more:hover .founder-more-arrow {
          transform: translateX(4px);
        }

        .founder-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(12,10,7,0.5);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
        .founder-modal-card {
          position: relative;
          width: 100%;
          max-width: 720px;
          max-height: 88vh;
          overflow-y: auto;
          background: var(--color-canvas-white);
          border-top: 3px solid var(--color-gilt);
          border-radius: 8px;
          box-shadow: 0 40px 90px -30px rgba(12,10,7,0.5);
          padding: 40px 44px 44px;
        }
        .founder-modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 999px;
          border: 1px solid var(--color-parchment-rule);
          background: var(--color-canvas-white);
          color: var(--color-ink-black);
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .founder-modal-close:hover {
          background: var(--color-gilt);
          border-color: var(--color-gilt);
          color: #fff;
        }
        .founder-modal-header {
          display: flex;
          align-items: center;
          gap: 20px;
          padding-bottom: 24px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--color-parchment-rule);
        }
        .founder-modal-photo {
          position: relative;
          flex-shrink: 0;
          width: 96px;
          height: 96px;
          border-radius: 999px;
          overflow: hidden;
        }
        @media (prefers-reduced-motion: reduce) {
          .founder-more-arrow, .founder-more, .founder-modal-close { transition: none; }
        }
        @media (max-width: 768px) {
          #about .section-wrap > div {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .founder-modal-card { padding: 32px 22px 28px; }
          .founder-modal-header { flex-direction: column; align-items: flex-start; gap: 14px; }
        }
      `,
        }}
      />
    </section>
  )
}
