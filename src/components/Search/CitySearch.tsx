import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Star, DollarSign, Users, Thermometer, ArrowRight } from 'lucide-react';
import { searchUtils, type SearchFilters, type SearchHistoryItem } from '../../utils/search';
import { ROUTES } from '../../utils/navigation';
import { formatCurrencyForUser, getUserPreferredCurrency, parsePrice } from '../../utils/currency';

interface CitySearchProps {
  onNavigate: (screen: any) => void;
}

const CitySearch: React.FC<CitySearchProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [minRating, setMinRating] = useState<number>(1);
  const [minPopularity, setMinPopularity] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'cost' | 'name'>('popularity');
  const [history, setHistory] = useState<SearchHistoryItem[]>(searchUtils.getHistory('city'));
  const navigate = useNavigate();

  const handleAddToTrip = () => {
    navigate(ROUTES.CREATE_TRIP);
  };

  const handleViewActivities = () => {
    navigate(ROUTES.ACTIVITY_SEARCH);
  };

  const regions = ['All', 'Europe', 'Asia', 'North America', 'South America', 'Africa', 'Oceania'];
  const budgetRanges = ['All', '$0-50/day', '$50-100/day', '$100-200/day', '$200+/day'];

  const cities = [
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
    id: 6,
    name: 'Rome',
    country: 'Italy',
    region: 'Europe',
    rating: 4.6,
    popularity: 87,
    costIndex: 110,
    dailyBudget: '$70-140',
    temperature: '16°C',
    bestTime: 'Apr-Jun, Sep-Oct',
    highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain'],
    image: 'https://images.pexels.com/photos/1701595/pexels-photo-1701595.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Eternal City with ancient history at every corner'
  },
  {
    id: 7,
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    rating: 4.8,
    popularity: 94,
    costIndex: 85,
    dailyBudget: '$40-100',
    temperature: '27°C',
    bestTime: 'Apr-Oct',
    highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Kuta Beach'],
    image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Island paradise with beaches, temples, and vibrant culture'
  },
  {
    id: 8,
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    rating: 4.6,
    popularity: 89,
    costIndex: 150,
    dailyBudget: '$120-250',
    temperature: '30°C',
    bestTime: 'Nov-Mar',
    highlights: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Mall'],
    image: 'https://lp-cms-production.imgix.net/features/2017/09/dubai-marina-skyline-2c8f1708f2a1.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop',
    description: 'Futuristic city with luxury shopping and desert adventures'
  },
  {
    id: 9,
    name: 'Maldives',
    country: 'Maldives',
    region: 'Asia',
    rating: 4.9,
    popularity: 93,
    costIndex: 200,
    dailyBudget: '$150-300',
    temperature: '28°C',
    bestTime: 'Nov-Apr',
    highlights: ['Overwater Villas', 'Coral Reefs', 'Private Islands'],
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Tropical luxury with crystal-clear waters and coral reefs'
  },
  {
    id: 10,
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    rating: 4.7,
    popularity: 90,
    costIndex: 130,
    dailyBudget: '$90-170',
    temperature: '23°C',
    bestTime: 'May-Oct',
    highlights: ['Oia Village', 'Red Beach', 'Caldera Views'],
    image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Whitewashed houses, blue domes, and romantic sunsets'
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
  },
  {
    id: 12,
    name: 'Jaipur',
    country: 'India',
    region: 'Asia',
    rating: 4.6,
    popularity: 90,
    costIndex: 45,
    dailyBudget: '$15-40',
    temperature: '26°C',
    bestTime: 'Oct-Mar',
    highlights: ['Hawa Mahal', 'Amber Fort', 'City Palace'],
    image: 'https://images.pexels.com/photos/460776/pexels-photo-460776.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'The Pink City, rich in royal heritage and vibrant bazaars'
  },
  {
    id: 13,
    name: 'Goa',
    country: 'India',
    region: 'Asia',
    rating: 4.5,
    popularity: 88,
    costIndex: 60,
    dailyBudget: '$25-70',
    temperature: '28°C',
    bestTime: 'Nov-Feb',
    highlights: ['Baga Beach', 'Basilica of Bom Jesus', 'Fort Aguada'],
    image: 'https://imgcld.yatra.com/ytimages/image/upload/v1517481987/AdvNation/ANN_DES67/ann_top_Goa_loQGrP.jpg',
    description: 'Beach paradise with Portuguese heritage and nightlife'
  },
  {
    id: 14,
    name: 'Kerala Backwaters',
    country: 'India',
    region: 'Asia',
    rating: 4.8,
    popularity: 92,
    costIndex: 55,
    dailyBudget: '$20-60',
    temperature: '27°C',
    bestTime: 'Sep-Mar',
    highlights: ['Houseboats', 'Alleppey', 'Kumarakom'],
    image: 'https://images.pexels.com/photos/1430676/pexels-photo-1430676.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Scenic backwaters, houseboats, and lush greenery'
  },
  {
    id: 15,
    name: 'Ladakh',
    country: 'India',
    region: 'Asia',
    rating: 4.9,
    popularity: 91,
    costIndex: 70,
    dailyBudget: '$30-80',
    temperature: '10°C',
    bestTime: 'Jun-Sep',
    highlights: ['Pangong Lake', 'Nubra Valley', 'Magnetic Hill'],
    image: 'https://imgcld.yatra.com/ytimages/image/upload/v1517480778/AdvNation/ANN_DES95/ann_top_Ladakh_buV00Q.jpg',
    description: 'Himalayan beauty with monasteries and high-altitude lakes'
  },
  {
    id: 16,
    name: 'Singapore',
    country: 'Singapore',
    region: 'Asia',
    rating: 4.6,
    popularity: 89,
    costIndex: 140,
    dailyBudget: '$100-200',
    temperature: '28°C',
    bestTime: 'Feb-Apr, Nov',
    highlights: ['Marina Bay Sands', 'Gardens by the Bay', 'Sentosa Island'],
    image: 'https://images.pexels.com/photos/290386/pexels-photo-290386.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Futuristic city-state with green spaces and diverse cuisine'
  },
  {
    id: 17,
    name: 'Machu Picchu',
    country: 'Peru',
    region: 'South America',
    rating: 4.9,
    popularity: 93,
    costIndex: 80,
    dailyBudget: '$40-100',
    temperature: '12°C',
    bestTime: 'Apr-Oct',
    highlights: ['Inca Citadel', 'Huayna Picchu', 'Sun Gate'],
    image: 'https://images.pexels.com/photos/259967/pexels-photo-259967.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Ancient Incan city in the Andes mountains'
  },
  {
    id: 18,
    name: 'Great Wall of China',
    country: 'China',
    region: 'Asia',
    rating: 4.8,
    popularity: 94,
    costIndex: 75,
    dailyBudget: '$30-70',
    temperature: '14°C',
    bestTime: 'Apr-May, Sep-Oct',
    highlights: ['Mutianyu', 'Badaling', 'Jinshanling'],
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'World’s longest man-made structure and historic marvel'
  },
  {
    id: 19,
    name: 'Sydney',
    country: 'Australia',
    region: 'Oceania',
    rating: 4.7,
    popularity: 90,
    costIndex: 130,
    dailyBudget: '$90-170',
    temperature: '22°C',
    bestTime: 'Sep-Nov, Mar-May',
    highlights: ['Sydney Opera House', 'Bondi Beach', 'Harbour Bridge'],
    image: 'https://images.pexels.com/photos/2193300/pexels-photo-2193300.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Harbour city with iconic landmarks and sunny beaches'
  },
  {
    id: 20,
    name: 'Istanbul',
    country: 'Turkey',
    region: 'Europe/Asia',
    rating: 4.6,
    popularity: 88,
    costIndex: 85,
    dailyBudget: '$40-90',
    temperature: '18°C',
    bestTime: 'Apr-Jun, Sep-Oct',
    highlights: ['Hagia Sophia', 'Blue Mosque', 'Grand Bazaar'],
    image: 'https://images.pexels.com/photos/2087001/pexels-photo-2087001.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'City where East meets West with rich history and culture'
  }
]


  function parseDailyBudgetRange(dailyBudget: string): { min: number; max: number } | null {
    const nums = dailyBudget.match(/\d+/g);
    if (!nums || nums.length === 0) return null;
    if (nums.length === 1) return { min: Number(nums[0]), max: Number(nums[0]) };
    return { min: Number(nums[0]), max: Number(nums[1]) };
  }

  function budgetFilterMatches(cityBudget: string, selected: string): boolean {
    if (selected === 'All') return true;
    const map: Record<string, { min?: number; max?: number }> = {
      '$0-50/day': { max: 50 },
      '$50-100/day': { min: 50, max: 100 },
      '$100-200/day': { min: 100, max: 200 },
      '$200+/day': { min: 200 }
    };
    const range = parseDailyBudgetRange(cityBudget);
    const sel = map[selected];
    if (!range || !sel) return true;
    const avg = (range.min + range.max) / 2;
    if (sel.min != null && avg < sel.min) return false;
    if (sel.max != null && avg > sel.max) return false;
    return true;
  }

  const filteredCities = useMemo(() => {
    const base = cities.filter(city => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = !query || city.name.toLowerCase().includes(query);
      const matchesRegion = selectedRegion === 'All' || city.region === selectedRegion;
      const matchesBudget = budgetFilterMatches(city.dailyBudget, selectedBudget);
      const matchesRating = city.rating >= minRating;
      const matchesPopularity = city.popularity >= minPopularity;
      return matchesSearch && matchesRegion && matchesBudget && matchesRating && matchesPopularity;
    });

    const sorted = [...base].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'cost': {
          const ra = parseDailyBudgetRange(a.dailyBudget);
          const rb = parseDailyBudgetRange(b.dailyBudget);
          const avga = ra ? (ra.min + ra.max) / 2 : Number.MAX_SAFE_INTEGER;
          const avgb = rb ? (rb.min + rb.max) / 2 : Number.MAX_SAFE_INTEGER;
          return avga - avgb;
        }
        case 'name':
          return a.name.localeCompare(b.name);
        case 'popularity':
        default:
          return b.popularity - a.popularity;
      }
    });

    return sorted;
  }, [cities, searchQuery, selectedRegion, selectedBudget, minRating, minPopularity, sortBy]);

  const getCurrentFilters = (): SearchFilters => ({ selectedRegion, selectedBudget, minRating, minPopularity, sortBy });

  const handleExecuteSearch = () => {
    const next = searchUtils.addHistory('city', searchQuery, getCurrentFilters());
    setHistory(next);
  };

  const applyHistory = (query: string, filters: SearchFilters) => {
    setSearchQuery(query);
    const f: any = filters;
    if (typeof f.selectedRegion === 'string') setSelectedRegion(f.selectedRegion);
    if (typeof f.selectedBudget === 'string') setSelectedBudget(f.selectedBudget);
    if (typeof f.minRating === 'number') setMinRating(f.minRating);
    if (typeof f.minPopularity === 'number') setMinPopularity(f.minPopularity);
    if (typeof f.sortBy === 'string') setSortBy(f.sortBy as any);
  };

  const handleClearHistory = () => {
    searchUtils.clearHistory('city');
    setHistory([]);
  };

  const getCostColor = (costIndex: number) => {
    if (costIndex < 100) return 'text-green-600';
    if (costIndex < 120) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">Explore Cities</h1>
        <p className="text-sm sm:text-base text-gray-600">Discover amazing destinations around the world</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="flex flex-col gap-3 sm:gap-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cities or countries..."
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
            />
          </div>

          {/* Filters Row */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {/* Region Filter */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
            >
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>

            {/* Budget Filter */}
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
            >
              {budgetRanges.map(range => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 sm:py-3 rounded-xl flex items-center justify-center sm:justify-start space-x-2 transition-colors text-sm sm:text-base"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>

            {/* Execute Search */}
            <button
              onClick={handleExecuteSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 sm:py-3 rounded-xl font-medium text-sm sm:text-base"
            >
              Search
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Rating: {minRating.toFixed(1)}</label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={0.1}
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Popularity: {minPopularity}%</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={minPopularity}
                  onChange={(e) => setMinPopularity(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Search History */}
            {history.length > 0 && (
              <div className="mt-6">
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
        )}
      </div>

      {/* Results Count */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-0">
        <p className="text-sm sm:text-base text-gray-600">{filteredCities.length} cities found</p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm w-full sm:w-auto"
        >
          <option value="popularity">Sort by Popularity</option>
          <option value="rating">Sort by Rating</option>
          <option value="cost">Sort by Cost</option>
          <option value="name">Sort by Name</option>
        </select>
      </div>

      {/* Cities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredCities.map((city) => (
          <div key={city.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            {/* City Image */}
            <div className="relative h-40 sm:h-48 overflow-hidden">
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs sm:text-sm font-medium">
                  {city.region}
                </span>
              </div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                <h3 className="text-lg sm:text-xl font-bold">{city.name}</h3>
                <p className="text-xs sm:text-sm opacity-90">{city.country}</p>
              </div>
            </div>

            {/* City Info */}
            <div className="p-4 sm:p-6">
              <p className="text-gray-600 text-sm mb-3 sm:mb-4 line-clamp-2">{city.description}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                  <span className="text-xs sm:text-sm font-medium">{city.rating}</span>
                  <span className="text-xs text-gray-500 hidden sm:inline">({city.popularity}% popularity)</span>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <DollarSign className={`w-3 h-3 sm:w-4 sm:h-4 ${getCostColor(city.costIndex)}`} />
                  <span className="text-xs sm:text-sm font-medium">
                    {(() => {
                      const range = parseDailyBudgetRange(city.dailyBudget);
                      if (range) {
                        const minFormatted = formatCurrencyForUser(range.min, 'USD', getUserPreferredCurrency());
                        const maxFormatted = formatCurrencyForUser(range.max, 'USD', getUserPreferredCurrency());
                        return `${minFormatted}-${maxFormatted}`;
                      }
                      return city.dailyBudget;
                    })()}
                  </span>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Thermometer className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                  <span className="text-xs sm:text-sm">{city.temperature}</span>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Users className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
                  <span className="text-xs sm:text-sm text-gray-600">{city.bestTime}</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-3 sm:mb-4">
                <p className="text-xs font-medium text-gray-700 mb-2">Top Attractions:</p>
                <div className="flex flex-wrap gap-1">
                  {city.highlights.slice(0, 2).map((highlight, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                      {highlight}
                    </span>
                  ))}
                  {city.highlights.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                      +{city.highlights.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-3 sm:pt-4 border-t border-gray-100 gap-3 sm:gap-0">
                
                <button
                  onClick={handleAddToTrip}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center space-x-1 transition-colors w-full sm:w-auto"
                >
                  <span>Add to Trip</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>


    </div>
  );
};

export default CitySearch;
