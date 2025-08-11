import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, MapPin, TrendingUp, Users, Clock, ArrowRight, Star, DollarSign, Thermometer } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';
import { getTrips, Trip } from '../../utils/api';

interface DashboardProps {
  onNavigate: (screen: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const navigate = useNavigate();
  const [userTrips, setUserTrips] = useState<Trip[]>([]);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  // Popular destinations data from CitySearch.tsx
  const popularDestinations = [
    {
      id: 1,
      name: 'Paris',
      country: 'France',
      rating: 4.8,
      popularity: 95,
      costIndex: 120,
      dailyBudget: '$80-150',
      temperature: '15°C',
      image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/11/7b/03/80.jpg',
    },
    {
      id: 2,
      name: 'Tokyo',
      country: 'Japan',
      rating: 4.7,
      popularity: 92,
      costIndex: 135,
      dailyBudget: '$90-180',
      temperature: '18°C',
      image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 3,
      name: 'Bali',
      country: 'Indonesia',
      rating: 4.8,
      popularity: 94,
      costIndex: 85,
      dailyBudget: '$40-100',
      temperature: '27°C',
      image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      name: 'Santorini',
      country: 'Greece',
      rating: 4.7,
      popularity: 90,
      costIndex: 130,
      dailyBudget: '$90-170',
      temperature: '23°C',
      image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400',
    }
  ];

  // Calculate dashboard stats from actual user trips
  const calculateDashboardStats = (trips: Trip[]) => {
    if (trips.length === 0) {
      return {
        total_trips: 0,
        cities_visited: 0,
        travel_days: 0,
        shared_trips: 0,
        upcoming_trips: 0,
        completed_trips: 0,
        total_budget: 0,
        average_rating: 0
      };
    }

    const cities = new Set<string>();
    let totalDays = 0;
    let totalBudget = 0;
    let completedTrips = 0;
    let planningTrips = 0;
    let sharedTrips = 0;

    trips.forEach(trip => {
      if (trip.destinations) {
        const parts = trip.destinations.split(', ');
        if (parts.length >= 2) {
          cities.add(parts[0].trim());
        }
      }

      if (trip.start_date && trip.end_date) {
        const start = new Date(trip.start_date);
        const end = new Date(trip.end_date);
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        totalDays += days;
      }

      if (trip.estimated_budget) {
        totalBudget += trip.estimated_budget;
      }

      // For now, assume trips with end dates in the past are completed
      if (trip.end_date) {
        const endDate = new Date(trip.end_date);
        if (endDate < new Date()) {
          completedTrips++;
        } else {
          planningTrips++;
        }
      }

      if (trip.is_public) {
        sharedTrips++;
      }
    });

    return {
      total_trips: trips.length,
      cities_visited: cities.size,
      travel_days: totalDays,
      shared_trips: sharedTrips,
      upcoming_trips: planningTrips,
      completed_trips: completedTrips,
      total_budget: totalBudget,
      average_rating: 4.7 // This would come from user reviews/ratings
    };
  };

  useEffect(() => {
    fetchUserTrips();
  }, []);

  const fetchUserTrips = async () => {
    try {
      setIsLoadingStats(true);
      const trips = await getTrips(); // Get actual user trips
      console.log('Dashboard: Fetched user trips:', trips); // Debug log
      setUserTrips(trips);
    } catch (error) {
      console.error('Error fetching user trips:', error);
      // Use empty array if API fails
      setUserTrips([]);
    } finally {
      setIsLoadingStats(false);
    }
  };

  const handleCreateTrip = () => {
    navigate(ROUTES.CREATE_TRIP);
  };

  const handleViewTrips = () => {
    navigate(ROUTES.TRIPS);
  };

  const handleExploreCities = () => {
    navigate(ROUTES.CITY_SEARCH);
  };

  const handleViewProfile = () => {
    navigate(ROUTES.PROFILE);
  };

  // Calculate stats from actual user trips
  const dashboardStats = calculateDashboardStats(userTrips);

  const stats = [
    { 
      label: 'Total Trips', 
      value: dashboardStats.total_trips.toString(), 
      icon: MapPin, 
      color: 'text-blue-600', 
      bg: 'bg-blue-100', 
      asset: '/assests/airplane travel icon vector.png' 
    },
    { 
      label: 'Cities Visited', 
      value: dashboardStats.cities_visited.toString(), 
      icon: TrendingUp, 
      color: 'text-teal-600', 
      bg: 'bg-teal-100' 
    },
    { 
      label: 'Travel Days', 
      value: dashboardStats.travel_days.toString(), 
      icon: Calendar, 
      color: 'text-coral-600', 
      bg: 'bg-orange-100' 
    },
    { 
      label: 'Shared Trips', 
      value: dashboardStats.shared_trips.toString(), 
      icon: Users, 
      color: 'text-purple-600', 
      bg: 'bg-purple-100' 
    }
  ];

  const getCostColor = (costIndex: number) => {
    if (costIndex < 100) return 'text-green-600';
    if (costIndex < 120) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 relative">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('/assests/..')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative z-10">
        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <img 
                src="/assests/logo.png" 
                alt="GlobeTrotter" 
                className="h-10 sm:w-20 sm:h-20"
              />
              <div>
                                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                    Welcome back, Traveler!
                  </h1>
                <p className="text-sm sm:text-base text-gray-600">Ready to plan your next adventure?</p>
              </div>
            </div>
                          {/* Refresh button removed - stats now update automatically from user trips */}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {isLoadingStats ? (
            // Loading skeleton
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/50 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="w-16 h-3 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="w-12 h-6 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                </div>
              </div>
            ))
          ) : (
            stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                      {/* Removed subtitle as it's not directly tied to stats anymore */}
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
            })
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <button
            onClick={handleCreateTrip}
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
            onClick={handleExploreCities}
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
                onClick={handleViewTrips}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              {isLoadingStats ? (
                // Loading skeleton for trips
                Array.from({ length: 2 }).map((_, index) => (
                  <div key={index} className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-lg border border-gray-100">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-lg animate-pulse flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <div className="w-24 h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="w-32 h-3 bg-gray-200 rounded animate-pulse mb-1"></div>
                      <div className="w-20 h-3 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                    <div className="w-16 h-6 bg-gray-200 rounded-full animate-pulse flex-shrink-0"></div>
                  </div>
                ))
              ) : userTrips.length > 0 ? (
                userTrips.map((trip) => (
                                  <div 
                    key={trip.id} 
                    className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-lg border border-gray-100 hover:bg-gray-50/50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/trips/${trip.id}`)}
                  >
                  <img
                    src={trip.cover_image || '/assests/geometric travel pattern wallpaper.jpg'}
                    alt={trip.title}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">{trip.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{trip.destinations || 'Unknown Destination'}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                      <span className="text-xs sm:text-sm text-gray-500">{trip.start_date ? new Date(trip.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A'} - {trip.end_date ? new Date(trip.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      trip.end_date && new Date(trip.end_date) < new Date() 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {trip.end_date && new Date(trip.end_date) < new Date() ? 'Completed' : 'Planning'}
                    </span>
                  </div>
                </div>
              ))
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No upcoming trips</p>
                  <button
                    onClick={handleCreateTrip}
                    className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Plan your first trip
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Popular Destinations */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 shadow-lg">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Popular Destinations</h2>
              <button
                onClick={handleExploreCities}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
              >
                <span>Explore</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {popularDestinations.map((destination) => (
                  <div key={destination.id} className="bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
                    {/* Destination Image */}
                    <div className="relative h-20 sm:h-24 overflow-hidden">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                      <div className="absolute bottom-2 left-2 text-white">
                        <h4 className="text-xs sm:text-sm font-semibold">{destination.name}</h4>
                        <p className="text-xs opacity-90">{destination.country}</p>
                      </div>
                    </div>
                    
                    {/* Destination Stats */}
                    <div className="p-2 sm:p-3">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-500" />
                          <span className="text-xs font-medium">{destination.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className={`w-3 h-3 ${getCostColor(destination.costIndex)}`} />
                          <span className="text-xs text-gray-600">{destination.dailyBudget}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Thermometer className="w-3 h-3 text-blue-500" />
                        <span className="text-xs text-gray-600">{destination.temperature}</span>
                      </div>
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
