import React, { useState } from 'react';
import { ChevronRight, MapPin, Calendar, Users, Star } from 'lucide-react';

const OurTripsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Helper component for section titles
  const SectionTitle = ({ title, subtitle }) => (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-semibold font-serif text-gray-800 tracking-wide">{title}</h2>
      <p className="mt-2 text-xl text-gray-500">{subtitle}</p>
    </div>
  );

  // Enhanced trip card component for the trips page
  const TripCard = ({ imageUrl, title, description, duration, groupSize, highlights, price, category, rating }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
      <div className="relative">
        <img src={imageUrl} alt={title} className="w-full h-64 object-cover" />
        <div className="absolute top-4 left-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {category}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex items-center bg-white bg-opacity-90 px-2 py-1 rounded-full">
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
          <span className="ml-1 text-sm font-semibold">{rating}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-serif text-gray-800 font-semibold mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed mb-4">{description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600">
            <Calendar className="h-4 w-4 mr-2" />
            <span className="text-sm">{duration}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="h-4 w-4 mr-2" />
            <span className="text-sm">{groupSize}</span>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2">Highlights:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-center">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-gray-800">{price}</span>
            <span className="text-gray-600"> per person</span>
          </div>
          <button className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors group">
            Book Now
            <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );

  const trips = [
    {
      id: 1,
      title: 'Luxury Rajasthan Palace Tour',
      description: 'Experience the grandeur of India with curated stays in historic palaces and heritage hotels.',
      duration: '14 Days',
      groupSize: '2-8 People',
      price: '₹4,50,000',
      category: 'Luxury',
      rating: '4.9',
      imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Stay in converted palaces and forts',
        'Private guided tours of Jaipur, Udaipur, Jodhpur',
        'Camel safari in the Thar Desert',
        'Traditional Rajasthani cultural performances'
      ]
    },
    {
      id: 2,
      title: 'Kerala Backwaters & Beaches',
      description: 'Discover the serene backwaters and pristine beaches of God\'s Own Country.',
      duration: '10 Days',
      groupSize: '2-6 People',
      price: '₹2,80,000',
      category: 'Nature',
      rating: '4.8',
      imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Houseboat cruise through backwaters',
        'Ayurvedic spa treatments',
        'Spice plantation tours',
        'Beach relaxation in Kovalam'
      ]
    },
    {
      id: 3,
      title: 'Golden Triangle & Tiger Safari',
      description: 'Classic India tour combined with thrilling wildlife safaris in national parks.',
      duration: '12 Days',
      groupSize: '2-10 People',
      price: '₹3,20,000',
      category: 'Wildlife',
      rating: '4.7',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Delhi, Agra, and Jaipur sightseeing',
        'Taj Mahal sunrise visit',
        'Tiger safaris in Ranthambore',
        'Local village interactions'
      ]
    },
    {
      id: 4,
      title: 'Spiritual Journey: Varanasi & Rishikesh',
      description: 'Immerse yourself in India\'s spiritual heritage along the sacred Ganges River.',
      duration: '8 Days',
      groupSize: '2-8 People',
      price: '₹2,20,000',
      category: 'Spiritual',
      rating: '4.9',
      imageUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Ganga Aarti ceremony in Varanasi',
        'Yoga and meditation sessions',
        'Visit to ashrams and temples',
        'River boat rides at sunrise'
      ]
    },
    {
      id: 5,
      title: 'Himalayan Adventure: Ladakh & Kashmir',
      description: 'High-altitude adventure through the stunning landscapes of the Indian Himalayas.',
      duration: '16 Days',
      groupSize: '4-12 People',
      price: '₹3,80,000',
      category: 'Adventure',
      rating: '4.8',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Leh-Ladakh mountain passes',
        'Monastery visits in remote valleys',
        'Houseboat stay in Dal Lake',
        'High-altitude trekking options'
      ]
    },
    {
      id: 6,
      title: 'Romantic Honeymoon Escape',
      description: 'Romantic journeys to enchanting destinations perfect for couples.',
      duration: '12 Days',
      groupSize: '2 People',
      price: '₹4,20,000',
      category: 'Romance',
      rating: '5.0',
      imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Private candlelit dinners',
        'Luxury resort accommodations',
        'Couples spa treatments',
        'Sunset boat rides and private tours'
      ]
    }
  ];

  const categories = [
    { key: 'all', label: 'All Trips' },
    { key: 'Luxury', label: 'Luxury Tours' },
    { key: 'Wildlife', label: 'Wildlife Safaris' },
    { key: 'Adventure', label: 'Adventure Tours' },
    { key: 'Spiritual', label: 'Spiritual Journeys' },
    { key: 'Romance', label: 'Romantic Getaways' },
    { key: 'Nature', label: 'Nature & Beaches' }
  ];

  const filteredTrips = selectedCategory === 'all' 
    ? trips 
    : trips.filter(trip => trip.category === selectedCategory);

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-white">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&auto=format&fit=crop&q=80"
          alt="Our Trips Hero"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">
            Our Curated Trips
          </h1>
          <p className="text-xl md:text-2xl">
            Discover extraordinary journeys crafted for the discerning traveler
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                  selectedCategory === category.key
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trips Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title={`${selectedCategory === 'all' ? 'All' : categories.find(c => c.key === selectedCategory)?.label} ${selectedCategory === 'all' ? 'Trips' : ''}`}
            subtitle={`${filteredTrips.length} carefully curated experiences await you`}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredTrips.map(trip => (
              <TripCard key={trip.id} {...trip} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Trips */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="Why Choose Our Trips?"
            subtitle="Experience the difference of expertly crafted journeys"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Expertise</h3>
              <p className="text-gray-600">Over 40 years of experience crafting authentic Indian experiences</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Small Groups</h3>
              <p className="text-gray-600">Intimate group sizes ensure personalized attention and flexibility</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Luxury Standards</h3>
              <p className="text-gray-600">Carefully selected accommodations and premium service standards</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Itineraries</h3>
              <p className="text-gray-600">Customizable trips tailored to your interests and preferences</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-semibold mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let our travel experts create a bespoke itinerary just for you. Every detail carefully planned, every moment extraordinary.
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
            Request Custom Itinerary
          </button>
        </div>
      </section>
    </div>
  );
};

export default OurTripsPage;
