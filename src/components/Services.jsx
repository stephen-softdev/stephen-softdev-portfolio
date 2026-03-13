import React from 'react';
import './Services.css';

const servicesData = [
  {
    title: 'Web Development',
    description: 'Custom, responsive websites built with modern technologies to grow your business.',
    icon: '🌐'
  },
  {
    title: 'Meta Ads & SEO',
    description: 'Strategic advertising and search optimization to drive traffic and conversions.',
    icon: '📈'
  },
  {
    title: 'Photo Editing',
    description: 'Professional photo enhancement and manipulation for your brand assets.',
    icon: '📸'
  },
  {
    title: 'Video Editing',
    description: 'Engaging video content edited to capture attention and tell your story.',
    icon: '🎥'
  },
  {
    title: 'Canva Design',
    description: 'Creative and professional designs for social media and marketing materials.',
    icon: '🎨'
  },
  {
    title: 'E-Visiting Card',
    description: 'Smart and interactive digital visiting cards for modern networking.',
    icon: '📇'
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2 className="section-title text-center">My Services</h2>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
