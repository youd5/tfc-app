import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const HomePage = () => {
  const scrollToTrips = () => {
    const tripsSection = document.getElementById('our-trips');
    if (tripsSection) {
      tripsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  // Helper component for section titles
  const SectionTitle = ({ title, subtitle }) => (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-semibold font-serif text-gray-800 tracking-wide">{title}</h2>
      <p className="mt-2 text-xl text-gray-500">{subtitle}</p>
    </div>
  );

  // Helper component for trip/card items
  const TripCard = ({ imageUrl, title, description }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
      <img src={imageUrl} alt={title} className="w-full h-56 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-serif text-gray-800 font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
        <Link 
          to="/trips" 
          className="mt-4 inline-flex items-center text-blue-700 font-semibold group hover:text-blue-800 transition-colors"
        >
          Explore
          <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );

  const trips = [
    { id: 1, title: 'Luxury India', description: 'Experience the grandeur of India with curated stays and bespoke services.', imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=80' },
    { id: 2, title: 'Honeymoon', description: 'Romantic journeys to enchanting destinations for an unforgettable start.', imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80' },
    { id: 3, title: 'Wildlife Safaris', description: 'Venture into the wild to witness India\'s majestic creatures in their natural habitat.', imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'},
  ];

  const specialInterests = [
    { id: 1, title: 'Yoga & Wellness', description: 'Rejuvenate your mind and body with tailored wellness retreats.', imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80' },
    { id: 2, title: 'Cruises & Houseboats', description: 'Relax and explore India\'s tranquil waterways on a serene cruise.', imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80' },
    { id: 3, title: 'Art & Culture', description: 'Immerse yourself in India\'s vibrant art, history, and ancient traditions.', imageUrl: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&auto=format&fit=crop&q=80' },
  ];

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <div className="relative h-[85vh] w-full flex items-center justify-center text-white text-center">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&auto=format&fit=crop&q=80"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-serif font-semibold leading-tight tracking-wide mb-6">
            Experience Luxury Tours at TFCWorld.
          </h1>
          <p className="text-lg md:text-xl mb-8">
            With over 20 years of experience, we craft unique and authentic journeys tailored just for you.
          </p>
          <button 
            onClick={scrollToTrips}
            className="px-8 py-3 rounded-full bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition-colors"
          >
            Begin Your Journey
          </button>
        </div>
      </div>

      {/* Our Trips Section */}
      <section id="our-trips" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <SectionTitle title="Our Trips" subtitle="Discover tailor-made experiences to inspire your next adventure." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {trips.map(trip => (
              <TripCard key={trip.id} {...trip} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Interest Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle title="Special Interest" subtitle="Dive into unique themes and curated activities." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {specialInterests.map(interest => (
              <TripCard key={interest.id} {...interest} />
            ))}
          </div>
        </div>
      </section>

      {/* Responsible Tourism Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=80"
              alt="Responsible Tourism"
              className="w-full h-auto object-cover rounded-lg shadow-xl"
            />
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl font-serif font-semibold text-gray-800 mb-4">
              Our Commitment to Sustainable Travel
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              We are dedicated to creating positive impacts on the communities and environments we visit. Our responsible tourism initiatives ensure that your journey is not only enriching for you, but also for the people and places you encounter.
            </p>
            <button className="inline-flex items-center px-8 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
