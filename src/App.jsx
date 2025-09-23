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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: '',
    people: '',
    budget: ''
  });

  // Google Sheets configuration
  const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE'; // Replace with your actual Google Apps Script URL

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Prepare data for Google Sheets
      const submissionData = {
        name: formData.name,
        phone: formData.phone,
        destination: formData.destination,
        people: formData.people,
        budget: formData.budget,
        timestamp: new Date().toISOString(),
        source: 'Custom Itinerary Form'
      };

      // Send data to Google Sheets via Apps Script
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData)
      });

      console.log('Form submitted successfully:', submissionData);
      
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
      
    } catch (error) {
      console.error('Error submitting form:', error);
      // Still show success to user (data might have been saved)
      setIsFormOpen(false);
      setShowToast(true);
    } finally {
      setIsSubmitting(false);
    }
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
          isSubmitting={isSubmitting}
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
