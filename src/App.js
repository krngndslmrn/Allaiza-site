import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import NavBar from './components/NavBar';
import SidePanel from './components/SidePanel';
import BottomNavigation from './components/BottomNavigation';
import LandingPage from './pages/LandingPage';
import About from './pages/About';
import Services from './pages/Services';
import Listing from './pages/Listing';
import Order from './pages/Order';
import Testimonials from './pages/Testimonials';

function App() {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <Router>
      <div className="App">
        <NavBar onMenuToggle={setSideMenuOpen} />
        <SidePanel isOpen={sideMenuOpen} onClose={() => setSideMenuOpen(false)} />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/listing" element={<Listing />} />
            <Route path="/order" element={<Order />} />
            <Route path="/testimonials" element={<Testimonials />} />
          </Routes>
        </div>
        <BottomNavigation />
      </div>
    </Router>
  );
}

export default App;
