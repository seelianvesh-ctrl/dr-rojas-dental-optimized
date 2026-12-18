import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Plus } from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '../data/clinicData';
import { trackWhatsAppClick } from '../lib/analytics';
import { TreatmentMotion } from './TreatmentMotion';

const categories = [
  { id: 'all', label: 'All Treatments' },
  { id: 'orthodontic', label: 'Clear Aligners & Braces' },
  { id: 'restorative', label: 'Root Canal & Implants' },
  { id: 'cosmetic', label: 'Cosmetic & Whitening' },
  { id: 'preventive', label: 'Preventive & Kids Care' },
  { id: 'surgical', label: 'Wisdom Extractions' },
];

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const whatsappMsg = (title: string) => encodeURIComponent(`Hi Dr. Roja, I would like to inquire about ${title} treatment at your Kurmannapalem clinic.`);

  return (
    <section id="services" className="services-section scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="services-heading" data-motion>
          <span className="services-eyebrow">( CLINICAL EXCELLENCE )</span>
          <h2 className="font-serif">Comprehensive Dental Care</h2>
          <p>From painless single-sitting root canals and clear aligners to kids dentistry, Dr. Roja delivers gentle, honest, and modern care.</p>
        </div>
        <div className="service-filters" aria-label="Filter treatments">
          {categories.map(tab => (
            <button key={tab.id} type="button" onClick={() => setActiveCategory(tab.id)} aria-pressed={activeCategory === tab.id} className={activeCategory === tab.id ? 'is-active' : ''}>{tab.label}</button>
          ))}
        </div>
        <div className="treatment-grid">
          {SERVICES.map((service, index) => (
            <article key={service.id} className="treatment-card" hidden={activeCategory !== 'all' && service.category !== activeCategory}>
              <div className={`treatment-art treatment-art--${service.id}`} style={{ '--treatment-background': `url(/treatments/${service.id}.${service.id === 'checkups' ? 'svg' : 'webp'})` } as React.CSSProperties} aria-hidden="true">
                <img src={`/treatments/${service.id}.${service.id === 'checkups' ? 'svg' : 'webp'}`} alt="" loading="lazy" decoding="async" />
                <span className="treatment-number">{String(index + 1).padStart(2, '0')} / 11</span>
                <TreatmentMotion serviceId={service.id} />
              </div>
              <div className="treatment-body">
                <span className="treatment-category">{service.category}</span>
                <h3 className="font-serif">{service.title}</h3>
                <p>{service.description}</p>
                <details className="treatment-details">
                  <summary>See more <Plus size={17} aria-hidden="true" /></summary>
                  <p>{service.details}</p>
                </details>
                <a href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${whatsappMsg(service.title)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick(`service-${service.id}`)}>
                  Inquire on WhatsApp <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="service-callout" data-motion>
          <div>
            <h3 className="font-serif">Not sure which treatment you need?</h3>
            <p>Describe your dental symptoms directly to Dr. Roja on WhatsApp for quick, honest guidance and cost estimates.</p>
          </div>
          <a href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hi, I want to book an appointment with Dr. Roja')}`} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('services-callout')}><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
};
