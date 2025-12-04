import React from 'react';
import PrimaryButton from '../components/PrimaryButton';

const About = () => {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>About AutoDrive</h1>
        <p>Leading the future of automotive excellence</p>
      </section>

      <section className="about-content">
        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">🏢</div>
            <h3>Our Story</h3>
            <p>Founded in 2020, AutoDrive has revolutionized the automotive industry by combining cutting-edge technology with exceptional customer service. We believe everyone deserves to drive their dream car.</p>
          </div>

          <div className="about-card">
            <div className="about-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>To provide premium vehicles with innovative features, unbeatable prices, and world-class service that exceeds customer expectations every single day.</p>
          </div>

          <div className="about-card">
            <div className="about-icon">👥</div>
            <h3>Our Team</h3>
            <p>Over 500 dedicated professionals working tirelessly to ensure every customer has the best experience possible. Our team is our greatest asset.</p>
          </div>

          <div className="about-card">
            <div className="about-icon">🌟</div>
            <h3>Our Values</h3>
            <p>Excellence, integrity, innovation, and customer-first approach define everything we do. We're committed to sustainable and ethical business practices.</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <h2>By The Numbers</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <h3>50,000+</h3>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item">
            <h3>1,000+</h3>
            <p>Vehicles Delivered</p>
          </div>
          <div className="stat-item">
            <h3>15</h3>
            <p>Countries Served</p>
          </div>
          <div className="stat-item">
            <h3>99%</h3>
            <p>Customer Satisfaction</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Join Our Community?</h2>
        <p>Experience the AutoDrive difference today</p>
        <PrimaryButton label="Get Started Now" onClick={() => window.location.href = '/listing'} type="primary" />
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

export default About;
