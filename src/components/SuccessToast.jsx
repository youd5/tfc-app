import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

// Success Toast Notification Component
const SuccessToast = ({ isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // Auto-hide after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
      <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3 max-w-md">
        <CheckCircle className="h-6 w-6 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="font-semibold">Request Submitted Successfully!</h4>
          <p className="text-sm opacity-90">We will contact you within 24 hours.</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default SuccessToast;
