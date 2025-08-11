import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Clock, DollarSign, Star, Users, MapPin, Plus, Heart, Calendar, Eye, BookOpen, X, ChevronDown, ChevronUp } from 'lucide-react';
import { 
  searchActivities, 
  getActivityCategories, 
  getFeaturedActivities, 
  getActivityStats,
  createActivityBooking,
  type Activity,
  type ActivityCategory,
  type ActivityStats,
  type ActivitySearchParams
} from '../../utils/api';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'profile' | 'admin';

interface ActivitySearchProps {
  onNavigate: (screen: Screen) => void;
}

const ActivitySearch: React.FC<ActivitySearchProps> = ({ onNavigate }) => {
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [minDuration, setMinDuration] = useState<number | undefined>();
  const [maxDuration, setMaxDuration] = useState<number | undefined>();
  const [minRating, setMinRating] = useState<number>(0);
  const [difficultyLevel, setDifficultyLevel] = useState<string>('');
  const [bookingRequired, setBookingRequired] = useState<boolean | undefined>();
  const [isFeatured, setIsFeatured] = useState<boolean | undefined>();
  const [location, setLocation] = useState<string>('');
  const [sortBy, setSortBy] = useState<'relevance' | 'priceAsc' | 'priceDesc' | 'rating' | 'duration'>('relevance');
  
  // State for data
  const [activities, setActivities] = useState<Activity[]>([]);
  const [categories, setCategories] = useState<ActivityCategory[]>([]);
  const [featuredActivities, setFeaturedActivities] = useState<Activity[]>([]);
  const [stats, setStats] = useState<ActivityStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // UI state
  const [showFilters, setShowFilters] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const [categoriesData, featuredData, statsData] = await Promise.all([
        getActivityCategories(),
        getFeaturedActivities(6),
        getActivityStats()
      ]);
      
      setCategories(categoriesData);
      setFeaturedActivities(featuredData);
      setStats(statsData);
      
      // Load initial activities
      await performSearch();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load activities');
    } finally {
      setIsLoading(false);
    }
  };

  const performSearch = async () => {
    try {
      setIsSearching(true);
      setError(null);
      
      const searchParams: ActivitySearchParams = {
        query: searchQuery || undefined,
        category: selectedCategory || undefined,
        subcategory: selectedSubcategory || undefined,
        min_price: minPrice,
        max_price: maxPrice,
        min_duration: minDuration,
        max_duration: maxDuration,
        min_rating: minRating > 0 ? minRating : undefined,
        difficulty_level: difficultyLevel || undefined,
        booking_required: bookingRequired,
        is_featured: isFeatured,
        location: location || undefined,
        page: 1,
        limit: 20
      };
      
      const results = await searchActivities(searchParams);
      setActivities(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search activities');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearch = () => {
    performSearch();
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedSubcategory('');
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setMinDuration(undefined);
    setMaxDuration(undefined);
    setMinRating(0);
    setDifficultyLevel('');
    setBookingRequired(undefined);
    setIsFeatured(undefined);
    setLocation('');
  };

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.category === category);
    return cat?.icon || '🎯';
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.category === category);
    return cat?.color || 'bg-gray-100 text-gray-800';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (remainingMinutes === 0) return `${hours}h`;
    return `${hours}h ${remainingMinutes}m`;
  };

  const handleBookActivity = async (activity: Activity) => {
    setSelectedActivity(activity);
    setShowBookingModal(true);
  };

  const handleViewActivity = (activity: Activity) => {
    setSelectedActivity(activity);
    setShowActivityModal(true);
  };

  const handleAddToTrip = (activity: Activity) => {
    // Store activity in localStorage for itinerary builder
    localStorage.setItem('selectedActivity', JSON.stringify(activity));
    onNavigate('itinerary-builder');
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading activities...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Activities</h1>
        <p className="text-gray-600">Discover amazing experiences for your trip</p>
        
        {/* Stats */}
        {stats && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-blue-600">{stats.total_activities}</div>
              <div className="text-sm text-gray-600">Activities</div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-green-600">{stats.average_rating.toFixed(1)}</div>
              <div className="text-sm text-gray-600">Avg Rating</div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-purple-600">{stats.total_reviews}</div>
              <div className="text-sm text-gray-600">Reviews</div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-orange-600">${stats.price_range.min}-${stats.price_range.max}</div>
              <div className="text-sm text-gray-600">Price Range</div>
            </div>
          </div>
        )}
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

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setSelectedSubcategory('');
            }}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.category} value={category.category}>
                {category.icon} {category.category}
              </option>
            ))}
          </select>

          {/* Subcategory Filter */}
          <select
            value={selectedSubcategory}
            onChange={(e) => setSelectedSubcategory(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            disabled={!selectedCategory}
          >
            <option value="">All Subcategories</option>
            {selectedCategory && categories.find(c => c.category === selectedCategory)?.subcategories.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>
        
        {/* Advanced Filters Toggle */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
            {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice || ''}
                    onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <span className="self-center text-gray-500">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice || ''}
                    onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Duration Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minDuration || ''}
                    onChange={(e) => setMinDuration(e.target.value ? Number(e.target.value) : undefined)}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                  <span className="self-center text-gray-500">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxDuration || ''}
                    onChange={(e) => setMaxDuration(e.target.value ? Number(e.target.value) : undefined)}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City or region"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                />
              </div>

              {/* Min Rating */}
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

              {/* Difficulty Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                <select
                  value={difficultyLevel}
                  onChange={(e) => setDifficultyLevel(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="">Any Difficulty</option>
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              {/* Booking Required */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Booking</label>
                <select
                  value={bookingRequired === undefined ? '' : bookingRequired.toString()}
                  onChange={(e) => setBookingRequired(e.target.value === '' ? undefined : e.target.value === 'true')}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="">Any</option>
                  <option value="true">Booking Required</option>
                  <option value="false">No Booking Required</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex items-center justify-between">
              <button 
                onClick={clearFilters}
                className="text-gray-600 hover:text-gray-800 text-sm font-medium"
              >
                Clear All Filters
              </button>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowFilters(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium disabled:opacity-50"
                >
                  {isSearching ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Featured Activities */}
      {featuredActivities.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredActivities.map((activity) => (
              <div key={activity.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <img
                    src={activity.image_url || 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=400'}
                    alt={activity.name}
                    className="w-full h-full object-cover"
                  />
                  {activity.is_featured && (
                    <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(activity.difficulty_level || '')}`}>
                      {activity.difficulty_level || 'Easy'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{activity.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium">{activity.rating?.toFixed(1) || 'N/A'}</span>
                      <span className="text-gray-500">({activity.total_reviews})</span>
                    </div>
                    <div className="text-lg font-bold text-green-600">
                      ${activity.cost_amount?.toFixed(0) || 'Free'}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{activity.duration_minutes ? formatDuration(activity.duration_minutes) : 'N/A'}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                      {getCategoryIcon(activity.category)} {activity.category}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewActivity(activity)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </button>
                    <button
                      onClick={() => handleBookActivity(activity)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      <BookOpen className="w-4 h-4 inline mr-1" />
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">All Activities</h2>
          <p className="text-gray-600">
            {activities.length} activities found
            {error && <span className="text-red-600 ml-2">Error: {error}</span>}
          </p>
        </div>
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)} 
          className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
        >
          <option value="relevance">Sort by Relevance</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="duration">Shortest Duration</option>
        </select>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activities.map((activity) => (
          <div key={activity.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="md:flex">
              {/* Activity Image */}
              <div className="md:w-1/3">
                <div className="h-48 md:h-full relative">
                  <img
                    src={activity.image_url || 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=400'}
                    alt={activity.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(activity.difficulty_level || '')}`}>
                      {activity.difficulty_level || 'Easy'}
                    </span>
                  </div>
                  {activity.is_featured && (
                    <div className="absolute top-4 right-4 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                </div>
              </div>

              {/* Activity Content */}
              <div className="md:w-2/3 p-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">{activity.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{activity.location}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                      {getCategoryIcon(activity.category)} {activity.category}
                      {activity.subcategory && ` • ${activity.subcategory}`}
                    </span>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-green-600">
                      ${activity.cost_amount?.toFixed(0) || 'Free'}
                    </p>
                    <p className="text-xs text-gray-500">per person</p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{activity.description}</p>

                {/* Activity Stats */}
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">{activity.rating?.toFixed(1) || 'N/A'}</span>
                    <span>({activity.total_reviews})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{activity.duration_minutes ? formatDuration(activity.duration_minutes) : 'N/A'}</span>
                  </div>
                  {activity.booking_required && (
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>Booking Required</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button 
                    onClick={() => handleViewActivity(activity)}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    View Details
                  </button>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleAddToTrip(activity)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg transition-colors"
                      title="Add to Trip"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    {activity.booking_required ? (
                      <button
                        onClick={() => handleBookActivity(activity)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Book Now
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAddToTrip(activity)}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Add to Trip
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {activities.length === 0 && !isSearching && !isLoading && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No activities found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters</p>
          <button
            onClick={clearFilters}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Activity Detail Modal */}
      {showActivityModal && selectedActivity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{selectedActivity.name}</h2>
                <button
                  onClick={() => setShowActivityModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <img
                src={selectedActivity.image_url || 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=400'}
                alt={selectedActivity.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedActivity.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedActivity.duration_minutes ? formatDuration(selectedActivity.duration_minutes) : 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{selectedActivity.rating?.toFixed(1) || 'N/A'} ({selectedActivity.total_reviews})</span>
                  </div>
                </div>
                
                <p className="text-gray-700">{selectedActivity.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-900">Category:</span>
                    <span className="ml-2 text-gray-600">{selectedActivity.category}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Difficulty:</span>
                    <span className="ml-2 text-gray-600">{selectedActivity.difficulty_level || 'Easy'}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Price:</span>
                    <span className="ml-2 text-gray-600">${selectedActivity.cost_amount?.toFixed(0) || 'Free'}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Booking:</span>
                    <span className="ml-2 text-gray-600">{selectedActivity.booking_required ? 'Required' : 'Not Required'}</span>
                  </div>
                </div>
                
                {selectedActivity.notes && (
                  <div>
                    <span className="font-medium text-gray-900">Notes:</span>
                    <p className="mt-1 text-gray-600">{selectedActivity.notes}</p>
                  </div>
                )}
                
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => handleAddToTrip(selectedActivity)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Add to Trip
                  </button>
                  {selectedActivity.booking_required && (
                    <button
                      onClick={() => {
                        setShowActivityModal(false);
                        handleBookActivity(selectedActivity);
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
                    >
                      Book Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedActivity && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Book Activity</h2>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900">{selectedActivity.name}</h3>
                  <p className="text-sm text-gray-600">{selectedActivity.location}</p>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Price per person:</span>
                    <span className="font-bold text-green-600">${selectedActivity.cost_amount?.toFixed(0) || 'Free'}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600">
                  This will redirect you to the booking page for this activity.
                </p>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setShowBookingModal(false);
                      // In a real app, this would redirect to the booking URL
                      if (selectedActivity.booking_url) {
                        window.open(selectedActivity.booking_url, '_blank');
                      } else {
                        alert('Booking URL not available for this activity.');
                      }
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Continue to Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivitySearch;
