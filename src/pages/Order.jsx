import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';

const Order = () => {
  const location = useLocation();
  const selectedCar = location.state?.selectedCar || 'Not selected';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    carModel: selectedCar,
    color: 'Black',
    deliveryDate: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'Credit Card',
    terms: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.terms) {
      alert('Please accept the terms and conditions');
      return;
    }
    console.log('Order Data:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        carModel: selectedCar,
        color: 'Black',
        deliveryDate: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        paymentMethod: 'Credit Card',
        terms: false,
      });
    }, 3000);
  };

  return (
    <div className="order-page">
      <section className="order-hero">
        <h1>Place Your Order</h1>
        <p>Complete your vehicle purchase with just a few clicks</p>
      </section>

      <section className="order-container">
        <div className="order-content">
          <div className="order-form-section">
            {submitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h2>Order Submitted Successfully!</h2>
                <p>Thank you for your order, {formData.firstName}!</p>
                <p>We'll contact you at {formData.email} with confirmation details.</p>
                <p className="order-details">
                  🚗 Vehicle: {formData.carModel}<br/>
                  🎨 Color: {formData.color}<br/>
                  📅 Expected Delivery: {formData.deliveryDate}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="order-form">
                <h2>Your Information</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      placeholder="John"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <h2 style={{ marginTop: '30px' }}>Vehicle Selection</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="carModel">Vehicle Model *</label>
                    <input
                      type="text"
                      id="carModel"
                      name="carModel"
                      value={formData.carModel}
                      readOnly
                      className="input-readonly"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="color">Color *</label>
                    <select
                      id="color"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                    >
                      <option>Black</option>
                      <option>White</option>
                      <option>Silver</option>
                      <option>Red</option>
                      <option>Blue</option>
                      <option>Gray</option>
                      <option>Gold</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryDate">Expected Delivery Date *</label>
                  <input
                    type="date"
                    id="deliveryDate"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <h2 style={{ marginTop: '30px' }}>Delivery Address</h2>

                <div className="form-group">
                  <label htmlFor="address">Street Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    placeholder="123 Main Street"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      placeholder="New York"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="state">State *</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      placeholder="NY"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">Zip Code *</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      placeholder="10001"
                    />
                  </div>
                </div>

                <h2 style={{ marginTop: '30px' }}>Payment Method</h2>

                <div className="form-group">
                  <label htmlFor="paymentMethod">Select Payment Method *</label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                  >
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>Bank Transfer</option>
                    <option>Financing</option>
                    <option>Cryptocurrency</option>
                  </select>
                </div>

                <div className="form-group checkbox">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="terms">
                    I agree to the terms and conditions *
                  </label>
                </div>

                <div className="form-actions">
                  <PrimaryButton label="🔄 Reset Form" onClick={() => setFormData({...formData, firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zipCode: ''})} type="secondary" />
                  <button type="submit" className="btn btn-primary">
                    ✓ Submit Order
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-item">
              <span>Selected Vehicle:</span>
              <strong>{formData.carModel}</strong>
            </div>
            <div className="summary-item">
              <span>Vehicle Color:</span>
              <strong>{formData.color}</strong>
            </div>
            <div className="summary-item">
              <span>Delivery Date:</span>
              <strong>{formData.deliveryDate || 'Not selected'}</strong>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-item">
              <span>Base Price:</span>
              <strong>$85,000</strong>
            </div>
            <div className="summary-item">
              <span>Customization:</span>
              <strong>$2,500</strong>
            </div>
            <div className="summary-item">
              <span>Delivery Fee:</span>
              <strong>$500</strong>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-item total">
              <span>Total Price:</span>
              <strong>$88,000</strong>
            </div>
            <div className="summary-note">
              <p>💡 This is an estimate. Final price may vary based on final specifications.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>❓ How long does delivery take?</h4>
            <p>Typical delivery time is 2-4 weeks after order confirmation, depending on customizations.</p>
          </div>
          <div className="faq-item">
            <h4>💳 What payment plans are available?</h4>
            <p>We offer flexible financing options, cryptocurrency payments, and traditional payment methods.</p>
          </div>
          <div className="faq-item">
            <h4>🛡️ Is the warranty included?</h4>
            <p>Yes! All vehicles come with a 5-year comprehensive warranty and roadside assistance.</p>
          </div>
          <div className="faq-item">
            <h4>🔄 Can I cancel or modify my order?</h4>
            <p>Orders can be modified within 48 hours. Cancellation policy applies as per terms.</p>
          </div>
        </div>
      </section>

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
              <li><a href="/">Features</a></li>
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

export default Order;
