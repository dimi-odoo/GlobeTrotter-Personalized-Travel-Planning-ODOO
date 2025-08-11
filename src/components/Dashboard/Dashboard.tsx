import React from 'react';
import { Plus, Calendar, MapPin, TrendingUp, Users, Clock, ArrowRight } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'profile' | 'admin';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const upcomingTrips = [
    {
      id: 1,
      title: 'European Adventure',
      destination: 'Paris, Rome, Barcelona',
      dates: 'Mar 15 - Mar 25, 2024',
      image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'Asian Explorer',
      destination: 'Tokyo, Seoul, Singapore',
      dates: 'Apr 10 - Apr 20, 2024',
      image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400',
      status: 'Planning'
    }
  ];

  const popularCities = [
   {
    id: 1,
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    rating: 4.8,
    popularity: 95,
    costIndex: 120,
    dailyBudget: '$80-150',
    temperature: '15°C',
    bestTime: 'Apr-Jun, Sep-Oct',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame'],
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/11/7b/03/80.jpg',
    description: 'The City of Light offers romance, culture, and world-class cuisine'
  },
  {
    id: 2,
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    rating: 4.7,
    popularity: 92,
    costIndex: 135,
    dailyBudget: '$90-180',
    temperature: '18°C',
    bestTime: 'Mar-May, Sep-Nov',
    highlights: ['Shibuya Crossing', 'Mount Fuji', 'Imperial Palace'],
    image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Modern metropolis blending traditional culture with cutting-edge technology'
  },
  {
    id: 3,
    name: 'New York',
    country: 'United States',
    region: 'North America',
    rating: 4.6,
    popularity: 90,
    costIndex: 140,
    dailyBudget: '$100-200',
    temperature: '12°C',
    bestTime: 'Apr-Jun, Sep-Nov',
    highlights: ['Central Park', 'Statue of Liberty', 'Times Square'],
    image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'The Big Apple - iconic skyline, Broadway shows, and endless energy'
  },
  {
    id: 4,
    name: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    rating: 4.5,
    popularity: 88,
    costIndex: 125,
    dailyBudget: '$85-160',
    temperature: '10°C',
    bestTime: 'May-Sep',
    highlights: ['Big Ben', 'British Museum', 'Tower Bridge'],
    image: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Historic charm meets modern innovation in this royal capital'
  },
  {
    id: 5,
    name: 'Barcelona',
    country: 'Spain',
    region: 'Europe',
    rating: 4.7,
    popularity: 85,
    costIndex: 95,
    dailyBudget: '$60-120',
    temperature: '20°C',
    bestTime: 'Apr-Jun, Sep-Oct',
    highlights: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter'],
    image: 'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Gaudí architecture, Mediterranean beaches, and vibrant culture'
  },
   {
    id: 11,
    name: 'Agra',
    country: 'India',
    region: 'Asia',
    rating: 4.7,
    popularity: 94,
    costIndex: 50,
    dailyBudget: '$20-50',
    temperature: '25°C',
    bestTime: 'Oct-Mar',
    highlights: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh'],
    image: 'https://images.pexels.com/photos/1583244/pexels-photo-1583244.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Home to the Taj Mahal, a UNESCO World Heritage wonder'
  }
  ];

  const stats = [
    { label: 'Total Trips', value: '12', icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-100', asset: '/assests/airplane travel icon vector.png' },
    { label: 'Cities Visited', value: '28', icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-100' },
    { label: 'Travel Days', value: '156', icon: Calendar, color: 'text-coral-600', bg: 'bg-orange-100' },
    { label: 'Shared Trips', value: '7', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('/assests/minimalist world map background.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative z-10">
        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <img 
              src="/assests/logo.png" 
              alt="GlobeTrotter" 
              className="h-10 sm:w-20 sm:h-20"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">Welcome back, John!</h1>
              <p className="text-sm sm:text-base text-gray-600">Ready to plan your next adventure?</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
                    {stat.asset ? (
                      <img 
                        src={stat.asset} 
                        alt={stat.label}
                        className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
                      />
                    ) : (
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <button
            onClick={() => onNavigate('create-trip')}
            className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-4 sm:p-6 text-left hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <img 
                src="/assests/airplane travel icon vector.png" 
                alt="Travel"
                className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
              />
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-70" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">Plan New Trip</h3>
            <p className="text-blue-100 text-sm">Create your next adventure</p>
          </button>

          <button
            onClick={() => onNavigate('city-search')}
            className="bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-xl p-4 sm:p-6 text-left hover:from-teal-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <MapPin className="w-6 h-6 sm:w-8 sm:h-8" />
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-70" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">Explore Cities</h3>
            <p className="text-teal-100 text-sm">Discover new destinations</p>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Upcoming Trips */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 shadow-lg">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Upcoming Trips</h2>
              <button
                onClick={() => onNavigate('trips')}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              {upcomingTrips.map((trip) => (
                <div key={trip.id} className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-lg border border-gray-100 hover:bg-gray-50/50 transition-colors cursor-pointer">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">{trip.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{trip.destination}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                      <span className="text-xs sm:text-sm text-gray-500">{trip.dates}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      trip.status === 'In Progress' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {trip.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Destinations */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 shadow-lg">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Popular Destinations</h2>
              <button
                onClick={() => onNavigate('city-search')}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
              >
                <span>Explore</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {popularCities.map((city, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg mb-2 sm:mb-3">
                      <img
                        src={city.image}
                        alt={city.name}
                        className="w-full h-20 sm:h-24 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
                    </div>
                    <h3 className="font-medium text-gray-900 text-xs sm:text-sm">{city.name}</h3>
                    <p className="text-xs text-gray-600 mb-1">{city.country}</p>
                    <div className="flex items-center space-x-1">
                      <div className="flex text-yellow-400 text-xs sm:text-sm">
                        {'★'.repeat(Math.floor(city.rating))}
                      </div>
                      <span className="text-xs text-gray-500">{city.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
