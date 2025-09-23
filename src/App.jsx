import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutUsPage from './components/AboutUsPage';
import OurTripsPage from './components/OurTripsPage';
import SpecialInterestPage from './components/SpecialInterestPage';
import ContactUsPage from './components/ContactUsPage';
import CustomItineraryForm from './components/CustomItineraryForm';
import SuccessToast from './components/SuccessToast';

const App = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: '',
    people: '',
    budget: ''
  });

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);
  const closeToast = () => setShowToast(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Close form and show success toast
    setIsFormOpen(false);
    setShowToast(true);
    
    // Reset form data
    setFormData({
      name: '',
      phone: '',
      destination: '',
      people: '',
      budget: ''
    });
  };

  return (
    <Router>
      <div className="bg-white text-gray-800 font-sans">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/trips" element={<OurTripsPage />} />
          <Route path="/special-interest" element={<SpecialInterestPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
        </Routes>
        <Footer onRequestItinerary={openForm} />
        
        {/* Global Form and Toast Components */}
        <CustomItineraryForm 
          isOpen={isFormOpen}
          onClose={closeForm}
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />
        <SuccessToast 
          isVisible={showToast}
          onClose={closeToast}
        />
      </div>
    </Router>
  );
};

export default App;
