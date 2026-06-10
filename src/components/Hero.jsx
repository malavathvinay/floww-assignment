import React, { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const orb1 = useRef(null);
  const orb2 = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      if (orb1.current) {
        orb1.current.style.transform = `translate(${x * 30 - 15}px, ${y * 30 - 15}px)`;
      }
      if (orb2.current) {
        orb2.current.style.transform = `translate(${x * -20 + 10}px, ${y * -20 + 10}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" ref={orb1} aria-hidden="true" />
        <div className="hero__orb hero__orb--2" ref={orb2} aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <div className="hero__badge">
          <span className="badge__dot" aria-hidden="true" />
          Trusted by 12,000+ finance teams
        </div>

        <h1 className="hero__headline">
          Finance that moves<br />
          <span className="headline__accent">as fast as you do</span>
        </h1>

        <p className="hero__sub">
          Floww unifies your company's spending, invoicing, and reporting into a single,
          beautifully simple platform — so your team can focus on building, not bookkeeping.
        </p>

        <div className="hero__cta">
          <a href="#signup" className="btn btn--accent btn--lg">
            Start for free
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#demo" className="btn btn--outline btn--lg">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
            </svg>
            Watch demo
          </a>
        </div>

        <div className="hero__social-proof">
          <div className="avatars" aria-hidden="true">
            {['A','B','C','D','E'].map((l,i) => (
              <div key={l} className="avatar" style={{zIndex: 5-i, '--hue': `${i * 55}deg`}}>{l}</div>
            ))}
          </div>
          <p className="social-proof__text">
            <strong>4.9 / 5</strong> from over 2,800 reviews
          </p>
        </div>
      </div>

      <div className="container hero__dashboard" aria-label="Product dashboard preview">
        <div className="dashboard__card dashboard__card--main">
          <div className="dashboard__header">
            <span className="dashboard__title">Cash overview</span>
            <span className="dashboard__badge dashboard__badge--up">↑ 12.4%</span>
          </div>
          <div className="dashboard__amount">$284,920</div>
          <div className="dashboard__chart" aria-hidden="true">
            {[40, 60, 45, 80, 65, 90, 72, 95, 88, 100, 84, 110].map((h, i) => (
              <div key={i} className="chart__bar" style={{ '--h': `${h}%` }} />
            ))}
          </div>
        </div>

        <div className="dashboard__side">
          <div className="dashboard__card dashboard__card--sm">
            <p className="sm-card__label">Monthly burn</p>
            <p className="sm-card__value">$42,310</p>
            <span className="dashboard__badge dashboard__badge--down">↓ 3.1%</span>
          </div>
          <div className="dashboard__card dashboard__card--sm">
            <p className="sm-card__label">Runway</p>
            <p className="sm-card__value">18 mo</p>
            <span className="dashboard__badge dashboard__badge--up">+2 mo</span>
          </div>
          <div className="dashboard__card dashboard__card--sm dashboard__card--transactions">
            <p className="sm-card__label">Recent</p>
            {[
              { name: 'AWS', amount: '-$3,200', color: '#f59e0b' },
              { name: 'Stripe', amount: '+$18,500', color: '#22c55e' },
              { name: 'Notion', amount: '-$320', color: '#6c63ff' },
            ].map(t => (
              <div key={t.name} className="transaction">
                <span className="transaction__dot" style={{ background: t.color }} aria-hidden="true" />
                <span className="transaction__name">{t.name}</span>
                <span className="transaction__amt" style={{ color: t.amount.startsWith('+') ? '#22c55e' : 'inherit' }}>
                  {t.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
