import React, { useMemo, useState } from 'react';
import { Search, Filter, Clock, DollarSign, Star, Users, MapPin, Plus } from 'lucide-react';
import { searchUtils, type SearchFilters, type SearchHistoryItem } from '../../utils/search';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'profile' | 'admin';

interface ActivitySearchProps {
  onNavigate: (screen: Screen) => void;
}

const ActivitySearch: React.FC<ActivitySearchProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'relevance' | 'priceAsc' | 'priceDesc' | 'rating' | 'duration'>('relevance');
  const [history, setHistory] = useState<SearchHistoryItem[]>(searchUtils.getHistory('activity'));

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
      includes: ['3-course dinner', 'Welcome drink', 'Live entertainment'],
      foodIcon: '/assests/fork plate restaurent.png'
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
      includes: ['Food tastings', 'Local guide', 'Cultural insights'],
      foodIcon: '/assests/restaurant food icon minimalist.png'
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
      groupSize: '8-20 people',
      includes: ['Transport', 'Guide', 'Lunch']
    },
    {
      id: 6,
      title: 'Gourmet Restaurant Experience',
      type: 'Food & Dining',
      city: 'Paris, France',
      duration: '2 hours',
      price: '$150',
      rating: 4.9,
      reviews: 1892,
      description: 'Fine dining experience at a Michelin-starred restaurant',
      highlights: ['Michelin-starred cuisine', 'Wine pairing', 'Chef\'s table'],
      image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '2-8 people',
      includes: ['Multi-course meal', 'Wine pairing', 'Chef interaction'],
      foodIcon: '/assests/menu_restaurent.png'
    }
  ];

  function parsePrice(value: string): number {
    const n = value.replace(/[^0-9.]/g, '');
    return Number(n || 0);
  }

  function durationMatches(durationLabel: string, selected: string): boolean {
    if (selected === 'All') return true;
    // crude mapping from label to minutes
    const map: Record<string, { min?: number; max?: number }> = {
      '< 1 hour': { max: 60 },
      '1-2 hours': { min: 60, max: 120 },
      '2-4 hours': { min: 120, max: 240 },
      '4-8 hours': { min: 240, max: 480 },
      'Full Day': { min: 480 }
    };
    const sel = map[selected];
    if (!sel) return true;
    const nums = durationLabel.match(/\d+(?:\.\d+)?/g);
    if (!nums) return true;
    // heuristic: take first number in hours
    const hours = Number(nums[0]);
    const mins = hours * 60;
    if (sel.min != null && mins < sel.min) return false;
    if (sel.max != null && mins > sel.max) return false;
    return true;
  }

  function budgetMatches(priceLabel: string, selected: string): boolean {
    if (selected === 'All') return true;
    const price = parsePrice(priceLabel);
    switch (selected) {
      case 'Free': return price === 0;
      case '$1-25': return price >= 1 && price <= 25;
      case '$25-50': return price >= 25 && price <= 50;
      case '$50-100': return price >= 50 && price <= 100;
      case '$100+': return price >= 100;
      default: return true;
    }
  }

  const filteredActivities = useMemo(() => {
    const base = activities.filter(activity => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = !query || activity.title.toLowerCase().includes(query) || activity.city.toLowerCase().includes(query);
      const matchesType = selectedType === 'All' || activity.type === selectedType;
      const matchesDuration = durationMatches(activity.duration, selectedDuration);
      const matchesBudget = budgetMatches(activity.price, selectedBudget);
      const matchesRating = activity.rating >= minRating;
      return matchesSearch && matchesType && matchesDuration && matchesBudget && matchesRating;
    });

    const sorted = [...base].sort((a, b) => {
      switch (sortBy) {
        case 'priceAsc': return parsePrice(a.price) - parsePrice(b.price);
        case 'priceDesc': return parsePrice(b.price) - parsePrice(a.price);
        case 'rating': return b.rating - a.rating;
        case 'duration': {
          const getMins = (d: string) => {
            const m = d.match(/\d+(?:\.\d+)?/);
            return m ? Number(m[0]) * 60 : 0;
          };
          return getMins(a.duration) - getMins(b.duration);
        }
        case 'relevance':
        default: return 0;
      }
    });
    return sorted;
  }, [activities, searchQuery, selectedType, selectedDuration, selectedBudget, minRating, sortBy]);

  const getCurrentFilters = (): SearchFilters => ({ selectedType, selectedDuration, selectedBudget, minRating, sortBy });
  
  const handleExecuteSearch = () => {
    const next = searchUtils.addHistory('activity', searchQuery, getCurrentFilters());
    setHistory(next);
  };
  
  const applyHistory = (query: string, filters: SearchFilters) => {
    setSearchQuery(query);
    const f: any = filters;
    if (typeof f.selectedType === 'string') setSelectedType(f.selectedType);
    if (typeof f.selectedDuration === 'string') setSelectedDuration(f.selectedDuration);
    if (typeof f.selectedBudget === 'string') setSelectedBudget(f.selectedBudget);
    if (typeof f.minRating === 'number') setMinRating(f.minRating);
    if (typeof f.sortBy === 'string') setSortBy(f.sortBy as any);
  };
  
  const handleClearHistory = () => {
    searchUtils.clearHistory('activity');
    setHistory([]);
  };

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
        
        {/* Advanced Filters */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Rating: {minRating.toFixed(1)}</label>
              <input 
                type="range" 
                min={0} 
                max={5} 
                step={0.1} 
                value={minRating} 
                onChange={(e) => setMinRating(Number(e.target.value))} 
                className="w-full" 
              />
            </div>
            <div className="md:col-span-2 flex items-end justify-end gap-3">
              <button 
                onClick={handleExecuteSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium"
              >
                Search
              </button>
            </div>
          </div>
          
          {/* Search History */}
          {history.length > 0 && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-700">Recent Searches</h3>
                <button onClick={handleClearHistory} className="text-xs text-gray-500 hover:text-gray-700">Clear All</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.slice(0, 6).map((h) => (
                  <button
                    key={h.id}
                    onClick={() => applyHistory(h.query, h.filters)}
                    className="px-3 py-1 rounded-full text-xs bg-gray-100 hover:bg-gray-200 text-gray-700"
                    title={h.query}
                  >
                    {h.query || 'Untitled'}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          {filteredActivities.length} activities found
        </p>
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)} 
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
        >
          <option value="relevance">Sort by Relevance</option>
          <option value="priceAsc">Sort by Price: Low to High</option>
          <option value="priceDesc">Sort by Price: High to Low</option>
          <option value="rating">Sort by Rating</option>
          <option value="duration">Sort by Duration</option>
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
                      <div className="flex items-center space-x-1">
                        {activity.type === 'Food & Dining' && activity.foodIcon && (
                          <img 
                            src={activity.foodIcon} 
                            alt="Food & Dining" 
                            className="w-4 h-4 object-contain"
                          />
                        )}
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          {activity.type}
                        </span>
                      </div>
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
                       onClick={() => {
                         // Store the selected activity for the itinerary builder
                         const selectedDayIndex = localStorage.getItem('selectedDayIndex');
                         if (selectedDayIndex) {
                           // Store activity data to be added to the specific day
                           const activityData = {
                             title: activity.title,
                             description: activity.description,
                             type: activity.type,
                             city: activity.city,
                             duration: activity.duration,
                             price: activity.price,
                             image: activity.image,
                             rating: activity.rating,
                             reviews: activity.reviews,
                             highlights: activity.highlights,
                             difficulty: activity.difficulty,
                             groupSize: activity.groupSize,
                             includes: activity.includes
                           };
                           localStorage.setItem('selectedActivity', JSON.stringify(activityData));
                           localStorage.removeItem('selectedDayIndex'); // Clean up
                         }
                         onNavigate('itinerary-builder');
                       }}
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

    </div>
  );
};

export default ActivitySearch;