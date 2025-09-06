import React, { useState } from 'react';
import { ChevronRight, Calendar, Users, Star, Heart, Compass, Camera, Utensils } from 'lucide-react';

const SpecialInterestPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Helper component for section titles
  const SectionTitle = ({ title, subtitle }) => (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-semibold font-serif text-gray-800 tracking-wide">{title}</h2>
      <p className="mt-2 text-xl text-gray-500">{subtitle}</p>
    </div>
  );

  // Enhanced special interest card component
  const InterestCard = ({ imageUrl, title, description, duration, groupSize, highlights, price, category, rating, features }) => (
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
          <h4 className="font-semibold text-gray-800 mb-2">What's Included:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-center">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {features && (
          <div className="mb-4">
            <h4 className="font-semibold text-gray-800 mb-2">Special Features:</h4>
            <div className="flex flex-wrap gap-2">
              {features.map((feature, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                  {feature}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-gray-800">{price}</span>
            <span className="text-gray-600"> per person</span>
          </div>
          <button className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors group">
            Learn More
            <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );

  const specialInterests = [
    {
      id: 1,
      title: 'Yoga & Wellness Retreats',
      description: 'Rejuvenate your mind, body, and soul with tailored wellness retreats in serene locations.',
      duration: '7-14 Days',
      groupSize: '4-12 People',
      price: '£1,800',
      category: 'Wellness',
      rating: '4.9',
      imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Daily yoga and meditation sessions',
        'Ayurvedic treatments and consultations',
        'Organic vegetarian meals',
        'Visits to sacred temples and ashrams'
      ],
      features: ['All Levels Welcome', 'Certified Instructors', 'Spa Treatments', 'Digital Detox']
    },
    {
      id: 2,
      title: 'Kerala Cruises & Houseboats',
      description: 'Relax and explore India\'s tranquil backwaters on luxury houseboats and river cruises.',
      duration: '5-10 Days',
      groupSize: '2-8 People',
      price: '£2,200',
      category: 'Water Adventures',
      rating: '4.8',
      imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Private houseboat accommodation',
        'Traditional Kerala cuisine onboard',
        'Village visits and local interactions',
        'Sunset cruises through palm-lined canals'
      ],
      features: ['AC Houseboats', 'Chef Onboard', 'Fishing Equipment', 'Cultural Shows']
    },
    {
      id: 3,
      title: 'Art & Culture Immersion',
      description: 'Immerse yourself in India\'s vibrant art, history, and ancient cultural traditions.',
      duration: '8-12 Days',
      groupSize: '6-15 People',
      price: '£2,500',
      category: 'Cultural',
      rating: '4.7',
      imageUrl: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'UNESCO World Heritage site visits',
        'Traditional art and craft workshops',
        'Classical music and dance performances',
        'Meet renowned local artists'
      ],
      features: ['Expert Guides', 'Workshop Materials', 'Performance Tickets', 'Art Souvenirs']
    },
    {
      id: 4,
      title: 'Culinary Journey',
      description: 'Discover India\'s diverse flavors through cooking classes and food tours across regions.',
      duration: '6-10 Days',
      groupSize: '4-10 People',
      price: '£1,900',
      category: 'Culinary',
      rating: '4.8',
      imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Hands-on cooking classes with local chefs',
        'Market tours and spice shopping',
        'Regional specialties tasting',
        'Home dining experiences with families'
      ],
      features: ['Recipe Cards', 'Spice Kits', 'Chef Interactions', 'Market Tours']
    },
    {
      id: 5,
      title: 'Photography Expeditions',
      description: 'Capture India\'s stunning landscapes, wildlife, and cultural moments with expert guidance.',
      duration: '10-15 Days',
      groupSize: '4-8 People',
      price: '£3,200',
      category: 'Photography',
      rating: '4.9',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Golden hour and blue hour shooting',
        'Wildlife photography in national parks',
        'Portrait sessions with locals',
        'Post-processing workshops'
      ],
      features: ['Pro Equipment', 'Expert Mentorship', 'Editing Software', 'Print Portfolio']
    },
    {
      id: 6,
      title: 'Spiritual & Pilgrimage Tours',
      description: 'Experience India\'s spiritual heritage through sacred sites, temples, and meditation practices.',
      duration: '9-14 Days',
      groupSize: '6-12 People',
      price: '£2,100',
      category: 'Spiritual',
      rating: '4.9',
      imageUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80',
      highlights: [
        'Visit to four sacred Char Dham sites',
        'Sunrise prayers and evening aartis',
        'Meetings with spiritual teachers',
        'Meditation sessions in sacred spaces'
      ],
      features: ['Spiritual Guide', 'Sacred Offerings', 'Prayer Books', 'Blessed Items']
    }
  ];

  const categories = [
    { key: 'all', label: 'All Interests' },
    { key: 'Wellness', label: 'Wellness & Yoga' },
    { key: 'Water Adventures', label: 'Water Adventures' },
    { key: 'Cultural', label: 'Art & Culture' },
    { key: 'Culinary', label: 'Culinary Tours' },
    { key: 'Photography', label: 'Photography' },
    { key: 'Spiritual', label: 'Spiritual Tours' }
  ];

  const filteredInterests = selectedCategory === 'all' 
    ? specialInterests 
    : specialInterests.filter(interest => interest.category === selectedCategory);

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-white">
        <img
          src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1920&auto=format&fit=crop&q=80"
          alt="Special Interest Tours"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">
            Special Interest Tours
          </h1>
          <p className="text-xl md:text-2xl">
            Discover your passion through expertly curated themed experiences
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

      {/* Interests Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title={`${selectedCategory === 'all' ? 'All' : categories.find(c => c.key === selectedCategory)?.label} ${selectedCategory === 'all' ? 'Special Interests' : ''}`}
            subtitle={`${filteredInterests.length} unique experiences tailored to your interests`}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredInterests.map(interest => (
              <InterestCard key={interest.id} {...interest} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Special Interest Tours */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="Why Choose Our Special Interest Tours?"
            subtitle="Dive deeper into your passions with expert-led experiences"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Passion-Driven</h3>
              <p className="text-gray-600">Tours designed by experts who share your interests</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Small Groups</h3>
              <p className="text-gray-600">Intimate experiences with like-minded travelers</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Compass className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Guides</h3>
              <p className="text-gray-600">Learn from specialists and local masters</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Camera className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hands-On Learning</h3>
              <p className="text-gray-600">Interactive workshops and immersive activities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-semibold mb-6">
            Ready to Explore Your Interests?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us create a bespoke journey that aligns perfectly with your passions and interests.
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
            Plan My Special Interest Tour
          </button>
        </div>
      </section>
    </div>
  );
};

export default SpecialInterestPage;