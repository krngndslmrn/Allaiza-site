import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';
import FeatureCard from '../components/FeatureCard';
import Modal from '../components/Modal';
import Contact from '../components/Contact';

const LandingPage = () => {
  const navigate = useNavigate();
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleExplore = () => {
    navigate('/listing');
  };

  const handleOrder = () => {
    navigate('/order');
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Experience the Future of Driving</h1>
          <p className="hero-subtitle">
            Discover our collection of premium vehicles with cutting-edge technology
          </p>
          <div className="hero-buttons">
            <PrimaryButton label="🚗 Explore Now" onClick={handleExplore} type="primary" />
            <PrimaryButton label="📋 Order Today" onClick={handleOrder} type="secondary" />
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=600&h=400&fit=crop" alt="Premium Car" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2 className="section-title">Why Choose AutoDrive?</h2>
        <div className="features-grid">
          <FeatureCard
            icon="⚡"
            title="Lightning Fast"
            description="Experience acceleration like never before with our high-performance engines"
            onClick={() => setSelectedFeature({
              title: 'Lightning Fast Performance',
              icon: '⚡',
              content: (
                <div className="feature-detail">
                  <p>Our vehicles are engineered for maximum performance and speed. With advanced turbocharged engines and precision-tuned systems, you'll experience:</p>
                  <ul>
                    <li>0-60 mph in under 3 seconds on select models</li>
                    <li>Advanced engine management systems for optimal power delivery</li>
                    <li>Enhanced suspension for superior handling</li>
                    <li>Aerodynamic design for reduced drag</li>
                    <li>Performance monitoring dashboard</li>
                    <li>Track-ready capabilities</li>
                  </ul>
                  <p style={{marginTop: '1rem'}}>Perfect for those who crave the thrill of high-performance driving.</p>
                </div>
              )
            })}
          />
          <FeatureCard
            icon="🎨"
            title="Premium Design"
            description="Sleek and modern design that turns heads wherever you go"
            onClick={() => setSelectedFeature({
              title: 'Premium Design',
              icon: '🎨',
              content: (
                <div className="feature-detail">
                  <p>Every curve and line is meticulously crafted by world-renowned designers. Our vehicles feature:</p>
                  <ul>
                    <li>Award-winning exterior design</li>
                    <li>Premium materials throughout</li>
                    <li>Customizable color options (12+ colors)</li>
                    <li>LED lighting technology</li>
                    <li>Available custom wheels and trims</li>
                    <li>Aerodynamic efficiency</li>
                  </ul>
                  <p style={{marginTop: '1rem'}}>Stand out with a vehicle that reflects your unique style and personality.</p>
                </div>
              )
            })}
          />
          <FeatureCard
            icon="🛡️"
            title="Maximum Safety"
            description="Advanced safety features to protect you and your loved ones"
            onClick={() => setSelectedFeature({
              title: 'Maximum Safety',
              icon: '🛡️',
              content: (
                <div className="feature-detail">
                  <p>Your safety is our top priority. All vehicles are equipped with:</p>
                  <ul>
                    <li>Advanced airbag system (10+ airbags)</li>
                    <li>Lane departure warning</li>
                    <li>Collision avoidance system</li>
                    <li>Automatic emergency braking</li>
                    <li>360° camera system</li>
                    <li>5-star safety rating</li>
                    <li>Blind spot detection</li>
                    <li>Stability control systems</li>
                  </ul>
                  <p style={{marginTop: '1rem'}}>Drive with confidence knowing you're protected by the latest safety technology.</p>
                </div>
              )
            })}
          />
          <FeatureCard
            icon="🌍"
            title="Eco-Friendly"
            description="Sustainable vehicles with minimal environmental impact"
            onClick={() => setSelectedFeature({
              title: 'Eco-Friendly Technology',
              icon: '🌍',
              content: (
                <div className="feature-detail">
                  <p>Drive sustainably without compromising performance. Our vehicles feature:</p>
                  <ul>
                    <li>Electric or hybrid powertrains available</li>
                    <li>Up to 300+ mile electric range</li>
                    <li>Regenerative braking systems</li>
                    <li>Eco-driving mode</li>
                    <li>50% reduction in emissions</li>
                    <li>Recyclable interior materials</li>
                    <li>Home charging station compatible</li>
                  </ul>
                  <p style={{marginTop: '1rem'}}>Make a positive impact on the environment while enjoying premium driving.</p>
                </div>
              )
            })}
          />
          <FeatureCard
            icon="💎"
            title="Luxury Interior"
            description="Premium materials and cutting-edge comfort technology"
            onClick={() => setSelectedFeature({
              title: 'Luxury Interior',
              icon: '💎',
              content: (
                <div className="feature-detail">
                  <p>Indulge in ultimate comfort with our luxurious interiors featuring:</p>
                  <ul>
                    <li>Premium leather seating (heated & cooled)</li>
                    <li>Panoramic sunroof</li>
                    <li>Premium sound system (15+ speakers)</li>
                    <li>Ambient lighting (64 color options)</li>
                    <li>Massage function seats</li>
                    <li>Climate zones (multi-zone)</li>
                    <li>Panoramic display screens</li>
                  </ul>
                  <p style={{marginTop: '1rem'}}>Every journey becomes a first-class experience.</p>
                </div>
              )
            })}
          />
          <FeatureCard
            icon="🔧"
            title="Smart Technology"
            description="AI-powered features and seamless connectivity"
            onClick={() => setSelectedFeature({
              title: 'Smart Technology',
              icon: '🔧',
              content: (
                <div className="feature-detail">
                  <p>Stay connected with our intelligent AI systems:</p>
                  <ul>
                    <li>Voice-activated controls</li>
                    <li>Apple CarPlay & Android Auto</li>
                    <li>OTA (Over-The-Air) updates</li>
                    <li>Smart phone key access</li>
                    <li>Real-time traffic integration</li>
                    <li>Predictive maintenance alerts</li>
                    <li>IoT integration & smart home control</li>
                  </ul>
                  <p style={{marginTop: '1rem'}}>Experience the future of automotive technology today.</p>
                </div>
              )
            })}
          />
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="featured-cars">
        <h2 className="section-title">Featured Vehicles</h2>
        <div className="featured-grid">
          <div className="featured-car-item">
            <img src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop" alt="Tesla Model S" />
            <h3>Tesla Model S</h3>
            <p>$89,990</p>
            <PrimaryButton label="View Details" onClick={handleExplore} type="outline" />
          </div>
          <div className="featured-car-item">
            <img src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&h=300&fit=crop" alt="BMW M5" />
            <h3>BMW M5</h3>
            <p>$104,900</p>
            <PrimaryButton label="View Details" onClick={handleExplore} type="outline" />
          </div>
          <div className="featured-car-item">
            <img src="https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=400&h=300&fit=crop" alt="Audi A8" />
            <h3>Audi A8</h3>
            <p>$85,500</p>
            <PrimaryButton label="View Details" onClick={handleExplore} type="outline" />
          </div>
        </div>
        <div className="see-all-container">
          <PrimaryButton label="👉 See All Vehicles" onClick={handleExplore} type="primary" />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta">
        <h2>Ready to Drive Your Dream Car?</h2>
        <p>Join thousands of satisfied customers and find your perfect vehicle today</p>
        <PrimaryButton label="Start Your Journey" onClick={handleOrder} type="primary" />
      </section>

      {/* Contact Section */}
      <Contact />

      {/* Feature Detail Modal */}
      <Modal 
        isOpen={!!selectedFeature}
        onClose={() => setSelectedFeature(null)}
        title={selectedFeature?.title}
        icon={selectedFeature?.icon}
        content={selectedFeature?.content}
      />

      {/* Contact Section */}
      <Contact />

      {/* Feature Detail Modal */}
      <Modal 
        isOpen={!!selectedFeature}
        onClose={() => setSelectedFeature(null)}
        title={selectedFeature?.title}
        icon={selectedFeature?.icon}
        content={selectedFeature?.content}
      />

      {/* Footer */}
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
              <li><a href="/listing">Vehicles</a></li>
              <li><a href="/order">Order</a></li>
              <li><a href="#features">Features</a></li>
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

export default LandingPage;
