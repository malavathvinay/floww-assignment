import React from 'react';
import './Logos.css';

const logos = [
  'Linear', 'Vercel', 'Notion', 'Stripe', 'Loom', 'Retool', 'Figma', 'Supabase'
];

export default function Logos() {
  return (
    <section className="logos">
      <div className="container">
        <p className="logos__label">Trusted by teams at</p>
        <div className="logos__track">
          <div className="logos__inner" aria-hidden="true">
            {[...logos, ...logos].map((name, i) => (
              <span key={i} className="logos__item">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
