import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutUsPage from './components/AboutUsPage';
import OurTripsPage from './components/OurTripsPage';
import SpecialInterestPage from './components/SpecialInterestPage';
import ContactUsPage from './components/ContactUsPage';

const App = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);

  return (
    <Router>
      <div className="bg-white text-gray-800 font-sans">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/trips" element={<OurTripsPage isFormOpen={isFormOpen} setIsFormOpen={setIsFormOpen} />} />
          <Route path="/special-interest" element={<SpecialInterestPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
        </Routes>
        <Footer onRequestItinerary={openForm} />
      </div>
    </Router>
  );
};

export default App;
