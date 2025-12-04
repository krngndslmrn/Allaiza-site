import React from 'react';
import PrimaryButton from '../components/PrimaryButton';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      title: 'CEO, Tech Corp',
      image: '👨‍💼',
      text: 'AutoDrive made my car buying experience incredibly smooth. The service was exceptional and I got exactly what I wanted!',
      rating: 5
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      title: 'Entrepreneur',
      image: '👩‍💼',
      text: 'The financing options were so flexible and the team was incredibly helpful throughout the entire process. Highly recommended!',
      rating: 5
    },
    {
      id: 3,
      name: 'Michael Chen',
      title: 'Business Owner',
      image: '👨‍💻',
      text: 'I\'ve bought 3 cars from AutoDrive. Their consistency in quality and service is unmatched. Best car dealer ever!',
      rating: 5
    },
    {
      id: 4,
      name: 'Emma Davis',
      title: 'Healthcare Professional',
      image: '👩‍⚕️',
      text: 'From browsing to delivery, everything was perfect. The customer support is out of this world!',
      rating: 5
    },
    {
      id: 5,
      name: 'David Wilson',
      title: 'Architect',
      image: '🧑‍🏫',
      text: 'AutoDrive offers genuine value. No hidden costs, no surprises. Just honest business and great vehicles.',
      rating: 5
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      title: 'Marketing Manager',
      image: '👩‍🎨',
      text: 'I was nervous about buying online, but AutoDrive\'s transparent process gave me complete confidence!',
      rating: 5
    }
  ];

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>What Our Customers Say</h1>
        <p>Real stories from real customers who trusted AutoDrive</p>
      </section>

      <section className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-rating">
              {'⭐'.repeat(testimonial.rating)}
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <div className="testimonial-author">
              <span className="author-avatar">{testimonial.image}</span>
              <div className="author-info">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="testimonial-stats">
        <div className="stat-box">
          <h3>50,000+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-box">
          <h3>4.9/5</h3>
          <p>Average Rating</p>
        </div>
        <div className="stat-box">
          <h3>100%</h3>
          <p>Would Recommend</p>
        </div>
      </section>

      <section className="cta">
        <h2>Join Our Community of Happy Customers</h2>
        <p>Experience the AutoDrive difference today</p>
        <PrimaryButton label="Browse Vehicles" onClick={() => window.location.href = '/listing'} type="primary" />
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

export default Testimonials;
