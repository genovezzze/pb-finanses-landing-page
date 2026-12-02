import Link from 'next/link'
import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'

export default async function Footer() {
  const t = await getTranslations('footer')
  const nav = await getTranslations('footer.nav')
  const services = await getTranslations('services')
  const contact = await getTranslations('contact')
  const office = await getTranslations('office')
  const locale = await getLocale()

  const serviceItems = services.raw('items') as { name: string; slug: string }[]
  const links = ['about', 'clients', 'pricing', 'insights', 'contact', 'privacy'] as const
  const pages = {
    about: 'par-mums',
    clients: 'klienti',
    pricing: 'cenas',
    insights: 'jaunumi',
    contact: 'kontakti',
    privacy: 'privatuma-politika',
  }

  const socials = [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/PBFinanses/',
      icon: (
        <path d="M15 3h-2.9A4.1 4.1 0 0 0 8 7.1V10H5.6v3H8v8h3v-8h2.6l.5-3H11V7.3a1 1 0 0 1 1-1h3V3z" fill="currentColor" />
      ),
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/pbfinanses/',
      icon: (
        <>
          <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16.5" cy="7.5" r="1.05" fill="currentColor" />
        </>
      ),
    },
    {
      label: 'TikTok',
      href: 'https://www.tiktok.com/@pb.finanses',
      icon: (
        <path d="M14 4c.3 2 1.6 3.4 3.6 3.6v2.4c-1.2 0-2.4-.4-3.6-1.1v5.6a4.9 4.9 0 1 1-4.9-4.9c.3 0 .6 0 .9.1v2.5a2.4 2.4 0 1 0 1.6 2.3V4H14z" fill="currentColor" />
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/pb-finanses/',
      icon: (
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm6 0h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.35c0-1.28-.02-2.92-1.78-2.92-1.78 0-2.05 1.39-2.05 2.83V21H9V9z" fill="currentColor" />
      ),
    },
  ]

  return (
    <footer
      style={{
        background: 'var(--color-canvas-white)',
        color: 'var(--color-ink-black)',
        padding: '56px 0 32px',
        borderTop: '1px solid var(--color-parchment-rule)',
      }}
    >
      <div
        className="section-wrap footer-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr 1fr 1.2fr',
          gap: 40,
          paddingBottom: 40,
          borderBottom: '1px solid var(--color-parchment-rule)',
        }}
      >
        {/* Brand */}
        <div>
          <Image
            src="/images/PBFinanses_LOGO_500.png"
            loading="eager"
            alt="PB Finanses"
            width={500}
            height={270}
            className="footer-brand-logo"
            style={{
              width: 'auto',
              display: 'block',
              marginBottom: 16,
            }}
          />

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              color: 'var(--color-stone)',
              lineHeight: 1.6,
            }}
          >
            {t('tagline')}
          </p>

          {/* Social profiles */}
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="footer-social"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Services: every service page, not just one */}
        <div>
          <div className="footer-label">{t('cols.services')}</div>
          <div className="footer-list">
            {serviceItems.map((s) => (
              <Link key={s.slug} href={`/${locale}/pakalpojumi/${s.slug}`} className="footer-link">
                {s.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Company pages */}
        <div>
          <div className="footer-label">{t('cols.company')}</div>
          <div className="footer-list">
            {links.map((key) => (
              <Link key={key} href={`/${locale}/${pages[key]}`} className="footer-link">
                {nav(key)}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-label">{t('cols.contact')}</div>
          <div className="footer-list">
            <a href="tel:+37129716434" className="footer-link">+371 29716434</a>
            <a href="mailto:info@pbfinanses.lv" className="footer-link">info@pbfinanses.lv</a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Tirgus+iela+5,+Ventspils,+LV-3601"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {contact('address')}
            </a>
          </div>
          <dl className="footer-facts">
            <div>
              <dt>{t('hours')}</dt>
              <dd>{office('hours')}</dd>
            </div>
            <div>
              <dt>{t('languages')}</dt>
              <dd>{contact('languages')}</dd>
            </div>
          </dl>
          <Link href={`/${locale}/kontakti`} className="footer-cta">
            {contact('cta')}
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="section-wrap footer-bottom"
        style={{
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: 'var(--color-stone)',
          }}
        >
          {t('copyright')}
          {' · '}
          {/* Licence number is a legal credential, so it stays in view on
              every page rather than only in the block under the hero. */}
          {locale === 'en'
            ? 'SIA "PB Finanses", reg. No. 41203042116 · State Revenue Service licence AGL0000018'
            : 'SIA "PB Finanses", reģ. Nr. 41203042116 · VID licence AGL0000018'}
          {' · '}
          <Link
            href={`/${locale}/privatuma-politika`}
            style={{ color: 'var(--color-graphite)', textDecoration: 'underline' }}
          >
            {nav('privacy')}
          </Link>
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--color-stone)',
            letterSpacing: '0.06em',
          }}
        >
          pbfinanses.lv
        </span>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .footer-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 999px;
          border: 1px solid var(--color-gilt);
          color: var(--color-gilt);
          transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease, transform 0.2s cubic-bezier(0.16,1,0.3,1);
        }
        .footer-social:hover {
          color: #fff;
          background: var(--color-gilt);
          border-color: var(--color-gilt);
          transform: translateY(-2px);
        }
        .footer-brand-logo {
          height: 46px;
        }
        .footer-label {
          display: inline-block;
          font-family: var(--font-body);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fff;
          background: var(--color-gilt);
          border-radius: 999px;
          padding: 4px 12px;
          margin-bottom: 16px;
        }
        .footer-list { display: flex; flex-direction: column; gap: 10px; }
        .footer-link {
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--color-graphite);
          text-decoration: none;
          transition: color 0.15s;
        }
        .footer-link:hover { color: var(--color-gilt); }
        .footer-facts {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 20px 0 0;
        }
        .footer-facts dt {
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-gilt-dark);
          margin-bottom: 2px;
        }
        .footer-facts dd {
          margin: 0;
          font-family: var(--font-body);
          font-size: 14px;
          color: var(--color-graphite);
        }
        .footer-cta {
          display: inline-flex;
          margin-top: 22px;
          padding: 11px 22px;
          border-radius: 999px;
          background: var(--color-gilt);
          color: #fff;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }
        .footer-cta:hover { opacity: 0.88; }
        @media (max-width: 1100px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 768px) {
          .footer-brand-logo {
            height: 34px;
          }
        }
      `,
        }}
      />
    </footer>
  )
}
