import React, { useState } from 'react';
import { Search, Filter, Clock, DollarSign, Star, Users, MapPin, Plus } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'budget' | 'profile' | 'admin';

interface ActivitySearchProps {
  onNavigate: (screen: Screen) => void;
}

const ActivitySearch: React.FC<ActivitySearchProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('All');

  const activityTypes = ['All', 'Sightseeing', 'Museums', 'Food & Dining', 'Adventure', 'Entertainment', 'Shopping', 'Culture'];
  const durations = ['All', '< 1 hour', '1-2 hours', '2-4 hours', '4-8 hours', 'Full Day'];
  const budgets = ['All', 'Free', '$1-25', '$25-50', '$50-100', '$100+'];

  const activities = [
    {
      id: 1,
      title: 'Eiffel Tower Visit & Summit Access',
      type: 'Sightseeing',
      city: 'Paris, France',
      duration: '2-3 hours',
      price: '$25',
      rating: 4.8,
      reviews: 15420,
      description: 'Visit the iconic Eiffel Tower with skip-the-line access to the summit',
      highlights: ['Skip-the-line access', 'Summit views', 'Audio guide included'],
      image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-15 people',
      includes: ['Entrance ticket', 'Audio guide', 'Fast-track access']
    },
    {
      id: 2,
      title: 'Louvre Museum Guided Tour',
      type: 'Museums',
      city: 'Paris, France',
      duration: '3-4 hours',
      price: '$45',
      rating: 4.7,
      reviews: 8934,
      description: 'Explore masterpieces with a professional guide including Mona Lisa',
      highlights: ['Professional guide', 'Mona Lisa viewing', 'Small group tour'],
      image: 'https://images.pexels.com/photos/2675266/pexels-photo-2675266.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '8-12 people',
      includes: ['Skip-the-line ticket', 'Professional guide', 'Headphones']
    },
    {
      id: 3,
      title: 'Seine River Dinner Cruise',
      type: 'Food & Dining',
      city: 'Paris, France',
      duration: '2.5 hours',
      price: '$89',
      rating: 4.6,
      reviews: 5621,
      description: 'Romantic dinner cruise along the Seine with panoramic city views',
      highlights: ['3-course dinner', 'City views', 'Live music'],
      image: 'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '2-100 people',
      includes: ['3-course dinner', 'Welcome drink', 'Live entertainment']
    },
    {
      id: 4,
      title: 'Tokyo Food Walking Tour',
      type: 'Food & Dining',
      city: 'Tokyo, Japan',
      duration: '4 hours',
      price: '$85',
      rating: 4.9,
      reviews: 3247,
      description: 'Discover authentic Japanese cuisine in local neighborhoods',
      highlights: ['8 food tastings', 'Local guide', 'Hidden gems'],
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '6-12 people',
      includes: ['Food tastings', 'Local guide', 'Cultural insights']
    },
    {
      id: 5,
      title: 'Mount Fuji Day Trip',
      type: 'Adventure',
      city: 'Tokyo, Japan',
      duration: '10 hours',
      price: '$120',
      rating: 4.5,
      reviews: 2156,
      description: 'Full-day excursion to Mount Fuji with lake cruise and nature walks',
      highlights: ['Mount Fuji views', 'Lake cruise', 'Transport included'],
      image: 'https://images.pexels.com/photos/3010771/pexels-photo-3010771.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Moderate',
      groupSize: '15-25 people',
      includes: ['Transportation', 'Lake cruise', 'English guide']
    },
    {
      id: 6,
      title: 'Broadway Show Experience',
      type: 'Entertainment',
      city: 'New York, USA',
      duration: '3 hours',
      price: '$95',
      rating: 4.8,
      reviews: 7834,
      description: 'Premium Broadway show tickets with pre-show dinner option',
      highlights: ['Premium seating', 'Popular shows', 'Dinner option'],
      image: 'https://images.pexels.com/photos/3019019/pexels-photo-3019019.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-4 people',
      includes: ['Show ticket', 'Program', 'Seat selection']
    }
  ];

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || activity.type === selectedType;
    const matchesDuration = selectedDuration === 'All' || true; // Simplified duration filtering
    const matchesBudget = selectedBudget === 'All' || true; // Simplified budget filtering
    
    return matchesSearch && matchesType && matchesDuration && matchesBudget;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Activities</h1>
        <p className="text-gray-600">Discover amazing experiences for your trip</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Bar */}
          <div className="lg:col-span-2 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search activities or locations..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {activityTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Duration Filter */}
          <select
            value={selectedDuration}
            onChange={(e) => setSelectedDuration(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {durations.map(duration => (
              <option key={duration} value={duration}>{duration}</option>
            ))}
          </select>

          {/* Budget Filter */}
          <select
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all col-start-1 md:col-start-auto"
          >
            {budgets.map(budget => (
              <option key={budget} value={budget}>{budget}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          {filteredActivities.length} activities found
        </p>
        <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm">
          <option>Sort by Relevance</option>
          <option>Sort by Price: Low to High</option>
          <option>Sort by Price: High to Low</option>
          <option>Sort by Rating</option>
          <option>Sort by Duration</option>
        </select>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredActivities.map((activity) => (
          <div key={activity.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="md:flex">
              {/* Activity Image */}
              <div className="md:w-1/3">
                <div className="h-48 md:h-full relative">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(activity.difficulty)}`}>
                      {activity.difficulty}
                    </span>
                  </div>
                </div>
              </div>

              {/* Activity Content */}
              <div className="md:w-2/3 p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{activity.title}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{activity.city}</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {activity.type}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{activity.price}</p>
                    <p className="text-xs text-gray-500">per person</p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{activity.description}</p>

                {/* Activity Stats */}
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">{activity.rating}</span>
                    <span>({activity.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{activity.groupSize}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-700 mb-2">Highlights:</p>
                  <div className="flex flex-wrap gap-1">
                    {activity.highlights.map((highlight, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View Details
                  </button>
                  <div className="flex items-center space-x-3">
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onNavigate('itinerary-builder')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Add to Trip
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-3 rounded-xl font-medium transition-colors">
          Load More Activities
        </button>
      </div>
    </div>
  );
};

export default ActivitySearch;
