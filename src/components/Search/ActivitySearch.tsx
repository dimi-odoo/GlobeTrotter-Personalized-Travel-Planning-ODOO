import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Clock, DollarSign, Star, Users, MapPin, Plus } from 'lucide-react';
import { searchUtils, type SearchFilters, type SearchHistoryItem } from '../../utils/search';
import { ROUTES } from '../../utils/navigation';
import { formatCurrencyForUser, getUserPreferredCurrency, parsePrice } from '../../utils/currency';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'profile' | 'admin';

interface ActivitySearchProps {
  onNavigate: (screen: any) => void;
}

const ActivitySearch: React.FC<ActivitySearchProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'relevance' | 'priceAsc' | 'priceDesc' | 'rating' | 'duration'>('relevance');
  const [history, setHistory] = useState<SearchHistoryItem[]>(searchUtils.getHistory('activity'));
  const navigate = useNavigate();

  const handleAddToItinerary = (activity: any) => {
    console.log('handleAddToItinerary called with activity:', activity);
    // Store the selected activity in localStorage for ItineraryBuilder to pick up
    localStorage.setItem('selectedActivity', JSON.stringify(activity));
    
    // Show success message
    alert(`"${activity.title}" has been added to your trip!`);
    
    console.log('Navigating back to:', ROUTES.ITINERARY_BUILDER);
    navigate(ROUTES.ITINERARY_BUILDER);
  };

  const handleViewCities = () => {
    navigate(ROUTES.CITY_SEARCH);
  };

  const activityTypes = ['All', 'Sightseeing', 'Museums', 'Food & Dining', 'Adventure', 'Entertainment', 'Shopping', 'Culture', 'Transport', 'Accommodation'];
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
    },
    {
      id: 7,
      title: 'Colosseum & Roman Forum Tour',
      type: 'Sightseeing',
      city: 'Rome, Italy',
      duration: '3 hours',
      price: '$35',
      rating: 4.7,
      reviews: 12450,
      description: 'Skip-the-line access to the Colosseum and Roman Forum with expert guide',
      highlights: ['Skip-the-line access', 'Expert guide', 'Roman Forum included'],
      image: 'https://images.pexels.com/photos/1701595/pexels-photo-1701595.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-20 people',
      includes: ['Entrance tickets', 'Expert guide', 'Audio headsets']
    },
    {
      id: 8,
      title: 'Vatican Museums & Sistine Chapel',
      type: 'Museums',
      city: 'Rome, Italy',
      duration: '4 hours',
      price: '$55',
      rating: 4.8,
      reviews: 9876,
      description: 'Exclusive access to Vatican Museums and the breathtaking Sistine Chapel',
      highlights: ['Skip-the-line access', 'Sistine Chapel', 'Expert guide'],
      image: 'https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-15 people',
      includes: ['Entrance tickets', 'Expert guide', 'Audio headsets']
    },
    {
      id: 9,
      title: 'Traditional Italian Cooking Class',
      type: 'Food & Dining',
      city: 'Rome, Italy',
      duration: '4 hours',
      price: '$95',
      rating: 4.9,
      reviews: 2156,
      description: 'Learn to cook authentic Italian dishes in a local chef\'s kitchen',
      highlights: ['Hands-on cooking', 'Local ingredients', 'Wine tasting'],
      image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '2-8 people',
      includes: ['Cooking class', 'Ingredients', 'Wine tasting', 'Recipe book'],
      foodIcon: '/assests/fork plate restaurent.png'
    },
    {
      id: 10,
      title: 'Venice Gondola Ride',
      type: 'Sightseeing',
      city: 'Venice, Italy',
      duration: '30 minutes',
      price: '$80',
      rating: 4.6,
      reviews: 5432,
      description: 'Romantic gondola ride through the canals of Venice',
      highlights: ['Private gondola', 'Professional gondolier', 'Canal views'],
      image: 'https://images.pexels.com/photos/163236/luxury-yacht-boat-speed-water-163236.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '2-6 people',
      includes: ['Gondola ride', 'Professional gondolier', 'Commentary']
    },
    {
      id: 11,
      title: 'Barcelona Tapas Tour',
      type: 'Food & Dining',
      city: 'Barcelona, Spain',
      duration: '3 hours',
      price: '$75',
      rating: 4.8,
      reviews: 3456,
      description: 'Explore Barcelona\'s best tapas bars with a local food expert',
      highlights: ['5 tapas bars', 'Local guide', 'Wine pairings'],
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '4-12 people',
      includes: ['Tapas tastings', 'Local guide', 'Wine pairings'],
      foodIcon: '/assests/restaurant food icon minimalist.png'
    },
    {
      id: 12,
      title: 'Sagrada Familia Guided Tour',
      type: 'Sightseeing',
      city: 'Barcelona, Spain',
      duration: '2 hours',
      price: '$40',
      rating: 4.9,
      reviews: 8765,
      description: 'Skip-the-line access to Gaudi\'s masterpiece with expert guide',
      highlights: ['Skip-the-line access', 'Expert guide', 'Audio headsets'],
      image: 'https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-20 people',
      includes: ['Entrance ticket', 'Expert guide', 'Audio headsets']
    },
    {
      id: 13,
      title: 'Amsterdam Canal Cruise',
      type: 'Sightseeing',
      city: 'Amsterdam, Netherlands',
      duration: '1 hour',
      price: '$20',
      rating: 4.5,
      reviews: 12345,
      description: 'Scenic canal cruise through Amsterdam\'s historic waterways',
      highlights: ['Canal views', 'Audio commentary', 'Glass-top boat'],
      image: 'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-100 people',
      includes: ['Canal cruise', 'Audio commentary', 'Comfortable seating']
    },
    {
      id: 14,
      title: 'Van Gogh Museum Visit',
      type: 'Museums',
      city: 'Amsterdam, Netherlands',
      duration: '2 hours',
      price: '$25',
      rating: 4.7,
      reviews: 6789,
      description: 'Explore the world\'s largest collection of Van Gogh artworks',
      highlights: ['Van Gogh collection', 'Audio guide', 'Skip-the-line access'],
      image: 'https://images.pexels.com/photos/2675266/pexels-photo-2675266.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-50 people',
      includes: ['Entrance ticket', 'Audio guide', 'Exhibition access']
    },
    {
      id: 15,
      title: 'Prague Castle Complex Tour',
      type: 'Sightseeing',
      city: 'Prague, Czech Republic',
      duration: '3 hours',
      price: '$30',
      rating: 4.6,
      reviews: 4567,
      description: 'Comprehensive tour of Prague Castle and its historic buildings',
      highlights: ['Castle complex', 'St. Vitus Cathedral', 'Golden Lane'],
      image: 'https://images.pexels.com/photos/460621/pexels-photo-460621.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Moderate',
      groupSize: '1-15 people',
      includes: ['Entrance tickets', 'Expert guide', 'Audio headsets']
    },
    {
      id: 16,
      title: 'Budapest Thermal Bath Experience',
      type: 'Entertainment',
      city: 'Budapest, Hungary',
      duration: '3 hours',
      price: '$45',
      rating: 4.8,
      reviews: 3456,
      description: 'Relax in Budapest\'s famous thermal baths and spa facilities',
      highlights: ['Thermal baths', 'Spa treatments', 'Relaxation areas'],
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-20 people',
      includes: ['Bath access', 'Towels', 'Locker rental']
    },
    {
      id: 17,
      title: 'Vienna Classical Concert',
      type: 'Entertainment',
      city: 'Vienna, Austria',
      duration: '2 hours',
      price: '$65',
      rating: 4.9,
      reviews: 2345,
      description: 'Experience classical music in Vienna\'s historic concert halls',
      highlights: ['Classical music', 'Historic venue', 'Professional orchestra'],
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-200 people',
      includes: ['Concert ticket', 'Program booklet', 'Refreshments']
    },
    {
      id: 18,
      title: 'Swiss Alps Hiking Adventure',
      type: 'Adventure',
      city: 'Interlaken, Switzerland',
      duration: '6 hours',
      price: '$110',
      rating: 4.7,
      reviews: 1890,
      description: 'Guided hiking tour through the stunning Swiss Alps',
      highlights: ['Alpine views', 'Expert guide', 'Equipment provided'],
      image: 'https://images.pexels.com/photos/3010771/pexels-photo-3010771.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Moderate',
      groupSize: '4-12 people',
      includes: ['Expert guide', 'Hiking equipment', 'Lunch', 'Transport']
    },
    {
      id: 19,
      title: 'Greek Island Sunset Cruise',
      type: 'Entertainment',
      city: 'Santorini, Greece',
      duration: '4 hours',
      price: '$95',
      rating: 4.8,
      reviews: 2987,
      description: 'Magical sunset cruise around the volcanic islands of Santorini',
      highlights: ['Sunset views', 'Volcanic islands', 'Swimming stops'],
      image: 'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '2-50 people',
      includes: ['Cruise', 'Dinner', 'Drinks', 'Swimming equipment']
    },
    {
      id: 20,
      title: 'Istanbul Grand Bazaar Shopping',
      type: 'Shopping',
      city: 'Istanbul, Turkey',
      duration: '3 hours',
      price: '$35',
      rating: 4.5,
      reviews: 4123,
      description: 'Guided shopping tour through Istanbul\'s historic Grand Bazaar',
      highlights: ['Historic bazaar', 'Local guide', 'Bargaining tips'],
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=400',
      difficulty: 'Easy',
      groupSize: '1-10 people',
      includes: ['Local guide', 'Shopping tips', 'Bargaining assistance']
    }
  ];

  // Using imported parsePrice function from currency utils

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Activities</h1>
            <p className="text-gray-600">Discover amazing experiences for your trip</p>
          </div>
          <button
            onClick={() => navigate(ROUTES.ITINERARY_BUILDER)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
          >
            <span>←</span>
            <span>Back to Itinerary</span>
          </button>
        </div>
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
                    <p className="text-2xl font-bold text-green-600">
                      {formatCurrencyForUser(parsePrice(activity.price), 'USD', getUserPreferredCurrency())}
                    </p>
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
                       onClick={() => handleAddToItinerary(activity)}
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