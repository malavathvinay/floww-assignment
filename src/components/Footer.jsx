import React from 'react';
import './Footer.css';

const stats = [
  { value: '12K+', label: 'finance teams' },
  { value: '$4.2B', label: 'processed monthly' },
  { value: '99.99%', label: 'uptime SLA' },
  { value: '4 hrs', label: 'avg monthly close' },
];

const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
  Developers: ['API Docs', 'SDKs', 'Webhooks', 'Open Source'],
};

export default function Footer() {
  return (
    <>
      <section className="cta-section">
        <div className="container">
          <div className="stats__row">
            {stats.map(s => (
              <div key={s.label} className="stat-block">
                <span className="stat-block__value">{s.value}</span>
                <span className="stat-block__label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="cta-box">
            <div className="cta-box__glow" aria-hidden="true" />
            <h2 className="cta-box__title">Ready to close the books in hours, not days?</h2>
            <p className="cta-box__sub">Join 12,000+ companies already running on Floww. Free to start, no credit card needed.</p>
            <div className="cta-box__actions">
              <a href="#signup" className="btn btn--accent btn--lg">Start for free</a>
              <a href="#demo" className="btn btn--ghost btn--lg">Book a demo</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              <a href="/" className="navbar__logo" style={{marginBottom: 12}}>
                <span className="logo__icon" aria-hidden="true">◈</span>
                Floww
              </a>
              <p className="footer__tagline">Smart finance for teams<br />who move fast.</p>
              <div className="footer__social">
                {['twitter', 'github', 'linkedin'].map(s => (
                  <a key={s} href={`#${s}`} className="social-link" aria-label={s}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group} className="footer__col">
                <p className="footer__col-title">{group}</p>
                <ul>
                  {links.map(l => (
                    <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} Floww Technologies, Inc. All rights reserved.</p>
            <p>Built with care in San Francisco.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
