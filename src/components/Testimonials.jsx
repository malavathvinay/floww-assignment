import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "We cut our monthly close from three days to four hours. The cash flow forecasting alone paid for a year's subscription in the first month.",
    name: "Priya Mehta",
    role: "CFO at Kite",
    initials: "PM",
    hue: "220",
  },
  {
    quote: "After trying six finance tools, Floww was the first one our whole team actually wanted to use. The UI is just genuinely fun to navigate.",
    name: "Marcus Cole",
    role: "Head of Finance, Beam",
    initials: "MC",
    hue: "160",
  },
  {
    quote: "Migrated from three separate tools in one afternoon. The QuickBooks sync was flawless and our accountant was delighted.",
    name: "Soo-Jin Park",
    role: "COO, Drift Labs",
    initials: "SP",
    hue: "280",
  },
  {
    quote: "The anomaly detection caught a duplicate vendor charge worth $22k that we would have completely missed. It paid for itself immediately.",
    name: "David Osei",
    role: "VP Finance, Scale AI",
    initials: "DO",
    hue: "40",
  },
  {
    quote: "Board reports used to take my analyst a full day. Now they take seven minutes. That's not a typo.",
    name: "Rachel Lin",
    role: "CFO, Temporal",
    initials: "RL",
    hue: "340",
  },
  {
    quote: "We raised our Series B and the investors specifically praised the quality of our financial reporting. Floww made that possible.",
    name: "Tom Rajan",
    role: "Co-founder, Helios",
    initials: "TR",
    hue: "195",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">Real teams, real results</h2>
          <p className="section-sub">
            Over 12,000 finance teams trust Floww to run their numbers.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-card__stars" aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                    <path d="M7 1l1.545 3.13 3.455.502-2.5 2.436.59 3.44L7 8.885 3.91 10.508l.59-3.44L2 4.632l3.455-.502L7 1z"/>
                  </svg>
                ))}
              </div>
              <blockquote className="testimonial-card__quote">
                "{t.quote}"
              </blockquote>
              <div className="testimonial-card__author">
                <div
                  className="author__avatar"
                  style={{ '--hue': `${t.hue}deg` }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="author__name">{t.name}</p>
                  <p className="author__role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
