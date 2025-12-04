import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';

const Listing = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const carsPerPage = 6;

  // Extended car data with more images
  const allCars = [
    { id: 1, name: 'Tesla Model S', brand: 'Tesla', price: '$89,990', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop', specs: '0-60 mph: 1.99s | Range: 405 miles' },
    { id: 2, name: 'BMW M5', brand: 'BMW', price: '$104,900', image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&h=300&fit=crop', specs: '0-60 mph: 3.1s | Engine: 4.4L Twin-Turbo' },
    { id: 3, name: 'Audi A8', brand: 'Audi', price: '$85,500', image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=400&h=300&fit=crop', specs: '0-60 mph: 3.8s | Engine: 3.0L TFSI' },
    { id: 4, name: 'Mercedes-Benz S-Class', brand: 'Mercedes', price: '$110,250', image: 'https://images.unsplash.com/photo-1559305033-c5eb2cb2d00d?w=400&h=300&fit=crop', specs: '0-60 mph: 3.8s | Engine: 3.0L Turbo' },
    { id: 5, name: 'Porsche 911', brand: 'Porsche', price: '$120,000', image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop', specs: '0-60 mph: 2.8s | Engine: 3.8L Flat-Six' },
    { id: 6, name: 'Lamborghini Huracán', brand: 'Lamborghini', price: '$208,409', image: 'https://images.unsplash.com/photo-1552456380-5dda3b5ff86d?w=400&h=300&fit=crop', specs: '0-60 mph: 2.5s | Engine: 5.2L V10' },
    { id: 7, name: 'Ferrari F8 Tributo', brand: 'Ferrari', price: '$280,000', image: 'https://images.unsplash.com/photo-1569525776379-ca3fb078cdb0?w=400&h=300&fit=crop', specs: '0-60 mph: 2.9s | Engine: 3.9L Twin-Turbo' },
    { id: 8, name: 'Lexus LS', brand: 'Lexus', price: '$75,000', image: 'https://images.unsplash.com/photo-1606541753371-1e5fbf4aa117?w=400&h=300&fit=crop', specs: '0-60 mph: 4.6s | Engine: 3.5L V6' },
    { id: 9, name: 'Tesla Model 3', brand: 'Tesla', price: '$45,990', image: 'https://images.unsplash.com/photo-1560958089-fcf5ee9facda?w=400&h=300&fit=crop', specs: '0-60 mph: 3.1s | Range: 272 miles' },
    { id: 10, name: 'BMW i7', brand: 'BMW', price: '$102,650', image: 'https://images.unsplash.com/photo-1606611013016-969c19d4a42f?w=400&h=300&fit=crop', specs: '0-60 mph: 4.6s | Range: 324 miles' },
    { id: 11, name: 'Audi e-tron', brand: 'Audi', price: '$67,450', image: 'https://images.unsplash.com/photo-1618162692292-7ac56d7f7f1e?w=400&h=300&fit=crop', specs: '0-60 mph: 5.5s | Range: 226 miles' },
    { id: 12, name: 'Jaguar F-Type', brand: 'Jaguar', price: '$92,000', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop', specs: '0-60 mph: 3.5s | Engine: 2.0L Turbo' },
  ];

  // Filter cars by brand
  const filteredCars = selectedBrand === 'All' 
    ? allCars 
    : allCars.filter(car => car.brand === selectedBrand);

  // Pagination logic
  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const handleOrder = (carName) => {
    navigate('/order', { state: { selectedCar: carName } });
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const brands = ['All', ...new Set(allCars.map(car => car.brand))];

  return (
    <div className="listing-page">
      <section className="listing-hero">
        <h1>Our Premium Collection</h1>
        <p>Discover our finest selection of luxury and performance vehicles</p>
      </section>

      <section className="listing-container">
        {/* Filters Section */}
        <div className="filters-section">
          <h3>Filter by Brand</h3>
          <div className="brand-filters">
            {brands.map((brand) => (
              <button
                key={brand}
                className={`filter-btn ${selectedBrand === brand ? 'active' : ''}`}
                onClick={() => {
                  setSelectedBrand(brand);
                  setCurrentPage(1);
                }}
              >
                {brand}
              </button>
            ))}
          </div>
          <p className="results-count">Showing {currentCars.length} of {filteredCars.length} vehicles</p>
        </div>

        {/* Cars Grid */}
        <div className="cars-grid">
          {currentCars.map((car) => (
            <div key={car.id} className="car-card">
              <div className="car-image-container">
                <img src={car.image} alt={car.name} className="car-image" />
                <div className="car-overlay">
                  <span className="car-brand">{car.brand}</span>
                </div>
              </div>
              <div className="car-details">
                <h3>{car.name}</h3>
                <p className="car-specs">{car.specs}</p>
                <p className="car-price">{car.price}</p>
                <div className="car-buttons">
                  <PrimaryButton 
                    label="View Details" 
                    onClick={() => alert(`Details: ${car.name}\n\n${car.specs}`)} 
                    type="secondary"
                  />
                  <PrimaryButton 
                    label="Order Now" 
                    onClick={() => handleOrder(car.name)} 
                    type="primary"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="pagination">
          <PrimaryButton 
            label="← Previous" 
            onClick={handlePreviousPage} 
            type={currentPage === 1 ? 'outline' : 'secondary'}
            disabled={currentPage === 1}
          />
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <PrimaryButton 
            label="Next →" 
            onClick={handleNextPage} 
            type={currentPage === totalPages ? 'outline' : 'secondary'}
            disabled={currentPage === totalPages}
          />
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

export default Listing;
