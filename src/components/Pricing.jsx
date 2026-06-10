import React, { useState } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    desc: 'For early-stage founders tracking their first dollars.',
    cta: 'Start for free',
    ctaStyle: 'outline',
    features: [
      'Up to 3 users',
      '1 connected bank account',
      'Basic cash flow dashboard',
      'CSV exports',
      'Email support',
    ],
  },
  {
    name: 'Growth',
    monthlyPrice: 79,
    yearlyPrice: 63,
    desc: 'For Series A companies that need real financial ops.',
    cta: 'Get started',
    ctaStyle: 'accent',
    badge: 'Most popular',
    features: [
      'Unlimited users',
      '10 connected accounts',
      'AI-powered insights',
      '200+ integrations',
      'Custom reports & exports',
      'Slack & email alerts',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    monthlyPrice: null,
    yearlyPrice: null,
    desc: 'For Series B+ with complex multi-entity structures.',
    cta: 'Talk to sales',
    ctaStyle: 'outline',
    features: [
      'Everything in Growth',
      'Multi-entity consolidation',
      'Dedicated CSM',
      'Custom SLA',
      'SSO / SAML',
      'Audit logs',
      'On-prem deployment option',
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Pricing</span>
          <h2 className="section-title">Simple, honest pricing</h2>
          <p className="section-sub">No hidden fees. No per-seat surprises. Cancel anytime.</p>

          <div className="pricing__toggle" role="group" aria-label="Billing period">
            <button
              className={`toggle__btn${!yearly ? ' active' : ''}`}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <button
              className={`toggle__btn${yearly ? ' active' : ''}`}
              onClick={() => setYearly(true)}
            >
              Yearly
              <span className="toggle__save">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="pricing__grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card${plan.badge ? ' pricing-card--featured' : ''}`}
            >
              {plan.badge && (
                <div className="pricing-card__badge">{plan.badge}</div>
              )}
              <p className="pricing-card__name">{plan.name}</p>
              <div className="pricing-card__price">
                {plan.monthlyPrice === null ? (
                  <span className="price__custom">Custom</span>
                ) : plan.monthlyPrice === 0 ? (
                  <><span className="price__amount">$0</span><span className="price__period">/mo</span></>
                ) : (
                  <>
                    <span className="price__amount">
                      ${yearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="price__period">/mo</span>
                  </>
                )}
              </div>
              <p className="pricing-card__desc">{plan.desc}</p>

              <ul className="pricing-card__features">
                {plan.features.map(f => (
                  <li key={f}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="7" fill="rgba(108,99,255,0.15)"/>
                      <path d="M5 8l2 2 4-4" stroke="#8b85ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#signup"
                className={`pricing-card__cta btn btn--lg ${plan.ctaStyle === 'accent' ? 'btn--accent' : 'btn--ghost-border'}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
