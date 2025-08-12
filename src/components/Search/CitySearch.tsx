import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Star, DollarSign, Users, Thermometer, ArrowRight, Globe, TrendingUp, Clock, Heart } from 'lucide-react';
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
  const [animateCards, setAnimateCards] = useState(false);
  const [hoveredCity, setHoveredCity] = useState<number | null>(null);
  const [savingDestinations, setSavingDestinations] = useState<Set<number>>(new Set());
  const [savedDestinations, setSavedDestinations] = useState<Set<number>>(new Set());
  const navigate = useNavigate();

  // Trigger card animations after component mounts
  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 100);
    return () => clearTimeout(timer);
  }, []);



  const handleAddToTrip = () => {
    navigate(ROUTES.CREATE_TRIP);
  };

  const handleViewActivities = () => {
    navigate(ROUTES.ACTIVITY_SEARCH);
  };

  const handleSaveDestination = async (city: any) => {
    try {
      setSavingDestinations(prev => new Set(prev).add(city.id));
      
      // Simulate API call - replace with actual API call when backend is ready
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSavedDestinations(prev => new Set(prev).add(city.id));
      // You can add a toast notification here
    } catch (error) {
      console.error('Error saving destination:', error);
      // You can add error handling here
    } finally {
      setSavingDestinations(prev => {
        const newSet = new Set(prev);
        newSet.delete(city.id);
        return newSet;
      });
    }
  };

  const isDestinationSaved = (city: any) => {
    return savedDestinations.has(city.id);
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
    description: 'World\'s longest man-made structure and historic marvel'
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Header with Animation */}
        <div className="text-center mb-12 transform transition-all duration-1000 ease-out relative">
          {/* Floating decorative elements */}
          <div className="absolute top-0 left-10 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce opacity-60"></div>
          <div className="absolute top-20 right-20 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse opacity-60"></div>
          <div className="absolute bottom-10 left-20 w-5 h-5 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-bounce animation-delay-1000 opacity-60"></div>
          
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6 shadow-lg animate-bounce animate-pulse-glow">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 animate-fade-in-up">
            Explore Cities
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Discover amazing destinations around the world and plan your next adventure
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-400">
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-float">
              <TrendingUp className="w-5 h-5 text-green-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-700">Trending Destinations</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-float animation-delay-200">
              <Clock className="w-5 h-5 text-blue-500 animate-spin" />
              <span className="text-sm font-medium text-gray-700">Best Time to Visit</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-float animation-delay-400">
              <Heart className="w-5 h-5 text-pink-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-700">Curated Experiences</span>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-6 sm:p-8 mb-12 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-3xl">
          <div className="flex flex-col gap-6">
            {/* Enhanced Search Bar */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-hover:text-blue-500 transition-colors duration-300 animate-pulse" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cities, countries, or experiences..."
                  className="w-full pl-14 pr-6 py-4 border-0 rounded-2xl bg-white/90 backdrop-blur-sm focus:ring-4 focus:ring-blue-500/20 focus:bg-white transition-all duration-300 text-lg shadow-lg hover:shadow-xl"
                />
                {/* Floating search suggestions */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-bounce opacity-60"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse opacity-60"></div>
              </div>
            </div>

            {/* Enhanced Filters Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Region Filter */}
              <div className="relative group">
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full sm:w-auto px-6 py-3 bg-white/90 backdrop-blur-sm border-0 rounded-2xl shadow-lg focus:ring-4 focus:ring-blue-500/20 focus:bg-white transition-all duration-300 text-base font-medium cursor-pointer appearance-none pr-12"
                >
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 border-r-2 border-b-2 border-gray-400 rotate-45 pointer-events-none"></div>
              </div>

              {/* Budget Filter */}
              <div className="relative group">
                <select
                  value={selectedBudget}
                  onChange={(e) => setSelectedBudget(e.target.value)}
                  className="w-full sm:w-auto px-6 py-3 bg-white/90 backdrop-blur-sm border-0 rounded-2xl shadow-lg focus:ring-4 focus:ring-blue-500/20 focus:bg-white transition-all duration-300 text-base font-medium cursor-pointer appearance-none pr-12"
                >
                  {budgetRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 border-r-2 border-b-2 border-gray-400 rotate-45 pointer-events-none"></div>
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-2xl font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Filter className="w-5 h-5" />
                <span>Advanced Filters</span>
              </button>

              {/* Execute Search */}
              <button
                onClick={handleExecuteSearch}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex-1 sm:flex-none"
              >
                Search
              </button>
            </div>
          </div>

          {/* Enhanced Advanced Filters */}
          {showFilters && (
            <div className="mt-8 pt-8 border-t border-gray-200/50 animate-slide-down">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-700">Min Rating: {minRating.toFixed(1)} ⭐</label>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={0.1}
                    value={minRating}
                    onChange={(e) => setMinRating(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-700">Min Popularity: {minPopularity}% 📈</label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={minPopularity}
                    onChange={(e) => setMinPopularity(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
              </div>

              {/* Enhanced Search History */}
              {history.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-700">Recent Searches</h3>
                    <button 
                      onClick={handleClearHistory} 
                      className="text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 px-3 py-1 rounded-lg transition-colors duration-200"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {history.slice(0, 6).map((h) => (
                      <button
                        key={h.id}
                        onClick={() => applyHistory(h.query, h.filters)}
                        className="px-4 py-2 rounded-full text-sm bg-gradient-to-r from-blue-100 to-purple-100 hover:from-blue-200 hover:to-purple-200 text-gray-700 border border-blue-200/50 hover:border-blue-300/50 transition-all duration-200 transform hover:scale-105"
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

        {/* Results Count and Sort */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse"></div>
            <p className="text-lg text-gray-600 font-medium">{filteredCities.length} amazing cities found</p>
          </div>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-6 py-3 bg-white/80 backdrop-blur-sm border-0 rounded-2xl shadow-lg focus:ring-4 focus:ring-blue-500/20 focus:bg-white transition-all duration-300 text-base font-medium cursor-pointer appearance-none pr-12"
            >
              <option value="popularity">🔥 Sort by Popularity</option>
              <option value="rating">⭐ Sort by Rating</option>
              <option value="cost">💰 Sort by Cost</option>
              <option value="name">🔤 Sort by Name</option>
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 border-r-2 border-b-2 border-gray-400 rotate-45 pointer-events-none"></div>
          </div>
        </div>

        {/* Enhanced Cities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCities.map((city, index) => (
            <div
              key={city.id}
              className={`city-card group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 overflow-hidden ${
                animateCards ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'both'
              }}
              onMouseEnter={() => setHoveredCity(city.id)}
              onMouseLeave={() => setHoveredCity(null)}
            >
              {/* Enhanced City Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={city.image}
                  alt={city.name}
                  className="city-image w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Floating Region Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-gray-800 shadow-lg">
                    {city.region}
                  </span>
                </div>

                {/* Enhanced City Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-200 transition-colors duration-300">
                    {city.name}
                  </h3>
                  <p className="text-lg opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                    {city.country}
                  </p>
                </div>

                {/* Hover Effect Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-blue-600/80 to-purple-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center`}>
                  <div className="text-center text-white">
                    <Globe className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <p className="text-xl font-semibold">Explore {city.name}</p>
                  </div>
                </div>
              </div>

              {/* Enhanced City Info */}
              <div className="p-6 space-y-4">
                <p className="text-gray-600 leading-relaxed line-clamp-2 group-hover:text-gray-800 transition-colors duration-300">
                  {city.description}
                </p>

                                {/* Enhanced Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="stats-card flex items-center space-x-2 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200/50 hover:from-yellow-100 hover:to-orange-100 transition-all duration-300">
                    <Star className="w-5 h-5 text-yellow-500 animate-pulse" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{city.rating}</p>
                      <p className="text-xs text-gray-600">{city.popularity}% popular</p>
                    </div>
                  </div>
                  <div className="stats-card flex items-center space-x-2 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50 hover:from-green-100 hover:to-emerald-100 transition-all duration-300">
                    <DollarSign className={`w-5 h-5 ${getCostColor(city.costIndex)} animate-bounce`} />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {(() => {
                          const range = parseDailyBudgetRange(city.dailyBudget);
                          if (range) {
                            const minFormatted = formatCurrencyForUser(range.min, 'USD', getUserPreferredCurrency());
                            const maxFormatted = formatCurrencyForUser(range.max, 'USD', getUserPreferredCurrency());
                            return `${minFormatted}-${maxFormatted}`;
                          }
                          return city.dailyBudget;
                          })()}
                      </p>
                      <p className="text-xs text-gray-600">per day</p>
                    </div>
                  </div>
                  <div className="stats-card flex items-center space-x-2 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50 hover:from-blue-100 hover:to-indigo-100 transition-all duration-300">
                    <Thermometer className="w-5 h-5 text-blue-500 animate-pulse" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{city.temperature}</p>
                      <p className="text-xs text-gray-600">current</p>
                    </div>
                  </div>
                  <div className="stats-card flex items-center space-x-2 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200/50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300">
                    <Clock className="w-5 h-5 text-purple-500 animate-spin" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Best Time</p>
                      <p className="text-xs text-gray-600">{city.bestTime}</p>
                    </div>
                  </div>
                </div>

                {/* Enhanced Highlights */}
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span>Top Attractions</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {city.highlights.slice(0, 3).map((highlight, index) => (
                      <span 
                        key={index} 
                        className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-700 text-xs rounded-full border border-blue-200/50 hover:from-blue-200 hover:to-purple-200 transition-all duration-200 transform hover:scale-105"
                      >
                        {highlight}
                      </span>
                    ))}
                    {city.highlights.length > 3 && (
                      <span className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-600 text-xs rounded-full border border-gray-200/50">
                        +{city.highlights.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  {/* Add to Trip Button */}
                  <button
                    onClick={handleAddToTrip}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:from-blue-500 group-hover:to-purple-500 animate-pulse-glow"
                  >
                    <span>Add to Trip</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 animate-bounce" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-up animation-delay-600">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl text-blue-100 mb-6">Create your perfect trip with our curated city experiences</p>
            <button
              onClick={handleAddToTrip}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-pulse-glow"
            >
              Start Planning Now
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced city cards with better animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          
          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slide-down {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
            50% { box-shadow: 0 0 30px rgba(139, 92, 246, 0.5); }
          }
          
          .animate-blob {
            animation: blob 7s infinite;
          }
          
          .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out forwards;
          }
          
          .animate-slide-down {
            animation: slide-down 0.5s ease-out forwards;
          }
          
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          
          .animate-pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
          }
          
          .animation-delay-200 {
            animation-delay: 200ms;
          }
          
          .animation-delay-400 {
            animation-delay: 400ms;
          }
          
          .animation-delay-600 {
            animation-delay: 600ms;
          }
          
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          
          .animation-delay-4000 {
            animation-delay: 4s;
          }
          
          .shadow-3xl {
            box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
          }
          
          .slider::-webkit-slider-thumb {
            appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: linear-gradient(45deg, #3b82f6, #8b5cf6);
            cursor: pointer;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          }
          
          .slider::-moz-range-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: linear-gradient(45deg, #3b82f6, #8b5cf6);
            cursor: pointer;
            border: none;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          }
          
          .city-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .city-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
          
          .city-image {
            transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .city-card:hover .city-image {
            transform: scale(1.1);
          }
          
          .stats-card {
            transition: all 0.3s ease;
          }
          
          .stats-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
          }
        `
      }} />
    </div>
  );
};

export default CitySearch;
