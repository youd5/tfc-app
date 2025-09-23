import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Users, Star, Calendar } from 'lucide-react';

const Footer = ({ onRequestItinerary }) => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      {/* Call to Action Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-semibold mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let our travel experts create a bespoke itinerary just for you. Every detail carefully planned, every moment extraordinary.
          </p>
          <button 
            onClick={onRequestItinerary}
            className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Request Custom Itinerary
          </button>
        </div>
      </section>

      {/* Why Choose Our Trips Section */}
      <section className="py-20 bg-gray-700">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold font-serif text-white tracking-wide">Why Choose Our Trips?</h2>
            <p className="mt-2 text-xl text-gray-300">Experience the difference of expertly crafted journeys</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Local Expertise</h3>
              <p className="text-gray-300">Over 40 years of experience crafting authentic Indian experiences</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Small Groups</h3>
              <p className="text-gray-300">Intimate group sizes ensure personalized attention and flexibility</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Luxury Standards</h3>
              <p className="text-gray-300">Carefully selected accommodations and premium service standards</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Flexible Itineraries</h3>
              <p className="text-gray-300">Customizable trips tailored to your interests and preferences</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo and About */}
        <div>
          <h3 className="text-3xl font-serif font-bold text-white mb-4">TFCWorld.</h3>
          <p className="text-sm leading-relaxed">
            Crafting bespoke luxury tours to the Indian Subcontinent for over 40 years.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/trips" className="hover:text-white transition-colors">Our Trips</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            <li><Link to="/testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center">
              <MapPin className="h-4 w-4 mr-3 text-blue-600" />
              <span>Banglore, Karnataka, India</span>
            </li>
            <li className="flex items-center">
              <Phone className="h-4 w-4 mr-3 text-blue-600" />
              <span>+91 80 2000 9111</span>
            </li>
            <li className="flex items-center">
              <Mail className="h-4 w-4 mr-3 text-blue-600" />
              <span>info@tfcworld.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="h-6 w-6" />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
