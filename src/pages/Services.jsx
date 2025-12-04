import React, { useState } from 'react';
import PrimaryButton from '../components/PrimaryButton';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      icon: '🚗',
      title: 'Vehicle Sales',
      description: 'Browse and purchase from our extensive collection of premium vehicles',
      details: [
        '100+ vehicle models available',
        'Competitive pricing guaranteed',
        'Flexible payment plans',
        'Trade-in options',
        'Extended warranties'
      ]
    },
    {
      id: 2,
      icon: '🔧',
      title: 'Maintenance & Service',
      description: 'Expert maintenance and repair services for all vehicle types',
      details: [
        'Certified technicians',
        'Original parts only',
        'Free diagnostics',
        'Scheduled maintenance plans',
        '24/7 roadside assistance'
      ]
    },
    {
      id: 3,
      icon: '💰',
      title: 'Financing Solutions',
      description: 'Flexible financing options to make your dream car affordable',
      details: [
        'Competitive interest rates',
        '0% APR available',
        'Fast approval process',
        'Lease options',
        'Custom payment plans'
      ]
    },
    {
      id: 4,
      icon: '🛡️',
      title: 'Insurance Services',
      description: 'Comprehensive insurance coverage tailored to your needs',
      details: [
        'Partner with major insurers',
        'Competitive rates',
        'Easy claims process',
        'Coverage options for all types',
        'Fast policy setup'
      ]
    },
    {
      id: 5,
      icon: '🧹',
      title: 'Detailing & Customization',
      description: 'Premium detailing and customization services',
      details: [
        'Professional detailing',
        'Paint protection',
        'Interior treatments',
        'Custom modifications',
        'Performance upgrades'
      ]
    },
    {
      id: 6,
      icon: '🧪',
      title: 'Vehicle Inspection',
      description: 'Comprehensive vehicle inspections and pre-purchase checks',
      details: [
        'Multi-point inspections',
        'Pre-purchase evaluations',
        'Condition reports',
        'Mechanical checks',
        'Documentation review'
      ]
    }
  ];

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>Our Services</h1>
        <p>Comprehensive automotive solutions for all your needs</p>
      </section>

      <section className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card" onClick={() => setSelectedService(service)}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <PrimaryButton label="Learn More" onClick={(e) => {
              e.stopPropagation();
              setSelectedService(service);
            }} type="secondary" />
          </div>
        ))}
      </section>

      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-icon">{selectedService.icon}</span>
              <h2>{selectedService.title}</h2>
              <button className="modal-close" onClick={() => setSelectedService(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p>{selectedService.description}</p>
              <h4 style={{marginTop: '1.5rem', color: '#1a1a2e'}}>What's Included:</h4>
              <ul className="service-details">
                {selectedService.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>
            <div className="modal-footer">
              <PrimaryButton label="Contact Us" onClick={() => window.location.href = '/#contact'} type="primary" />
              <button className="btn btn-secondary" onClick={() => setSelectedService(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      <section className="cta">
        <h2>Need Something Specific?</h2>
        <p>Our team is ready to help with any automotive needs</p>
        <PrimaryButton label="Get In Touch" onClick={() => window.location.href = '/#contact'} type="primary" />
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>AutoDrive is your premier destination for premium vehicles and exceptional service.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/listing">Vehicles</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📧 info@autodrive.com</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📍 123 Auto Lane, Car City, CC 12345</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#facebook">Facebook</a>
              <a href="#twitter">Twitter</a>
              <a href="#instagram">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 AutoDrive. All rights reserved. Made with ❤️ for Allaiza</p>
        </div>
      </footer>
    </div>
  );
};

export default Services;
