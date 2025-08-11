import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Users, MapPin, TrendingUp, Calendar, Globe, DollarSign, Clock, Star, Thermometer, RefreshCw } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';
import { 
  getAllUsers, 
  getAllTrips, 
  UserProfile, 
  Trip,
  calculateAdminAnalytics,
  calculateTopDestinations,
  generateRecentActivity,
  calculateMonthlyGrowthTrends
} from '../../utils/api';

interface AdminDashboardProps {
  onNavigate: (screen: any) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const [timeFilter, setTimeFilter] = useState('30d');
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [allTrips, setAllTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setIsLoading(true);
      
      // Fetch ALL users and ALL trips data
      const [usersData, tripsData] = await Promise.all([
        getAllUsers(),
        getAllTrips()
      ]);
      
      console.log('AdminDashboard: Fetched all users data:', usersData);
      console.log('AdminDashboard: Fetched all trips data:', tripsData);
      
      setAllUsers(usersData);
      setAllTrips(tripsData);

    } catch (error) {
      console.error('Error fetching admin data:', error);
      setAllUsers([]);
      setAllTrips([]);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = async () => {
    setIsRefreshing(true);
    await fetchAdminData();
    setLastRefresh(new Date());
    setIsRefreshing(false);
  };

  // Filter data based on time filter
  const filteredData = useMemo(() => {
    const now = new Date();
    const filterDate = new Date();
    
    switch (timeFilter) {
      case '7d':
        filterDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        filterDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        filterDate.setDate(now.getDate() - 90);
        break;
      case '1y':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        filterDate.setDate(now.getDate() - 30);
    }

    const filteredUsers = allUsers.filter(user => 
      user.created_at ? new Date(user.created_at) >= filterDate : false
    );
    
    const filteredTrips = allTrips.filter(trip => 
      new Date(trip.start_date) >= filterDate
    );

    return { filteredUsers, filteredTrips, filterDate };
  }, [allUsers, allTrips, timeFilter]);

  // Calculate dynamic admin stats from filtered data
  const adminAnalytics = useMemo(() => calculateAdminAnalytics(filteredData.filteredUsers, filteredData.filteredTrips), [filteredData]);
  const topDestinations = useMemo(() => calculateTopDestinations(filteredData.filteredTrips), [filteredData.filteredTrips]);
  const recentActivity = useMemo(() => generateRecentActivity(filteredData.filteredUsers, filteredData.filteredTrips), [filteredData]);
  const monthlyData = useMemo(() => calculateMonthlyGrowthTrends(filteredData.filteredUsers, filteredData.filteredTrips), [filteredData]);

  // Calculate real-time percentage changes
  const calculatePercentageChange = (current: number, previous: number): string => {
    if (previous === 0) return current > 0 ? '+100%' : '0%';
    const change = ((current - previous) / previous) * 100;
    return change >= 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`;
  };

  // Calculate previous period data for comparison
  const previousPeriodData = useMemo(() => {
    const now = new Date();
    const currentFilterDate = filteredData.filterDate;
    const previousFilterDate = new Date(currentFilterDate);
    
    switch (timeFilter) {
      case '7d':
        previousFilterDate.setDate(previousFilterDate.getDate() - 7);
        break;
      case '30d':
        previousFilterDate.setDate(previousFilterDate.getDate() - 30);
        break;
      case '90d':
        previousFilterDate.setDate(previousFilterDate.getDate() - 90);
        break;
      case '1y':
        previousFilterDate.setFullYear(previousFilterDate.getFullYear() - 1);
        break;
    }

    const previousUsers = allUsers.filter(user => 
      user.created_at ? new Date(user.created_at) >= previousFilterDate && new Date(user.created_at) < currentFilterDate : false
    );
    
    const previousTrips = allTrips.filter(trip => 
      new Date(trip.start_date) >= previousFilterDate && new Date(trip.start_date) < currentFilterDate
    );

    return calculateAdminAnalytics(previousUsers, previousTrips);
  }, [allUsers, allTrips, timeFilter, filteredData.filterDate]);

  // Dynamic stats with real percentage changes
  const stats = useMemo(() => [
    { 
      label: 'Total Users', 
      value: adminAnalytics.totalUsers.toLocaleString(), 
      change: calculatePercentageChange(adminAnalytics.totalUsers, previousPeriodData.totalUsers), 
      changeValue: adminAnalytics.totalUsers - previousPeriodData.totalUsers,
      color: 'text-blue-600', 
      bg: 'bg-blue-100', 
      icon: Users 
    },
    { 
      label: 'Total Trips', 
      value: adminAnalytics.totalTrips.toLocaleString(), 
      change: calculatePercentageChange(adminAnalytics.totalTrips, previousPeriodData.totalTrips), 
      changeValue: adminAnalytics.totalTrips - previousPeriodData.totalTrips,
      color: 'text-green-600', 
      bg: 'bg-green-100', 
      icon: MapPin 
    },
    { 
      label: 'Cities Explored', 
      value: adminAnalytics.citiesExplored.toLocaleString(), 
      change: calculatePercentageChange(adminAnalytics.citiesExplored, previousPeriodData.citiesExplored), 
      changeValue: adminAnalytics.citiesExplored - previousPeriodData.citiesExplored,
      color: 'text-purple-600', 
      bg: 'bg-purple-100', 
      icon: Globe 
    },
    { 
      label: 'Avg Trip Budget', 
      value: `$${adminAnalytics.avgTripBudget.toLocaleString()}`, 
      change: calculatePercentageChange(adminAnalytics.avgTripBudget, previousPeriodData.avgTripBudget), 
      changeValue: adminAnalytics.avgTripBudget - previousPeriodData.avgTripBudget,
      color: 'text-orange-600', 
      bg: 'bg-orange-100', 
      icon: DollarSign 
    }
  ], [adminAnalytics, previousPeriodData]);

  // Additional dynamic metrics
  const additionalMetrics = useMemo(() => [
    {
      label: 'Active Users (Last 7 days)',
      value: allUsers.filter(user => {
        if (!user.created_at) return false;
        const lastActivity = new Date(user.created_at);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return lastActivity >= weekAgo;
      }).length,
      icon: Users,
      color: 'text-emerald-600'
    },
    {
      label: 'New Users This Month',
      value: allUsers.filter(user => {
        if (!user.created_at) return false;
        const userDate = new Date(user.created_at);
        const monthStart = new Date();
        monthStart.setDate(1);
        monthStart.setHours(0, 0, 0, 0);
        return userDate >= monthStart;
      }).length,
      icon: TrendingUp,
      color: 'text-blue-600'
    },
    {
      label: 'Upcoming Trips',
      value: allTrips.filter(trip => new Date(trip.start_date) > new Date()).length,
      icon: Calendar,
      color: 'text-purple-600'
    },
    {
      label: 'Total Budget Planned',
      value: `$${allTrips.reduce((total, trip) => total + (trip.estimated_budget || 0), 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-green-600'
    }
  ], [allUsers, allTrips]);

  const handleViewTrips = () => {
    navigate(ROUTES.TRIPS);
  };

  const handleViewUsers = () => {
    // In a real app, this would navigate to a users management page
    console.log('Navigate to users management');
  };

  const handleViewCities = () => {
    navigate(ROUTES.CITY_SEARCH);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading admin dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">
            Monitor platform performance and user engagement
            {lastRefresh && (
              <span className="ml-2 text-sm text-gray-500">
                • Last updated: {lastRefresh.toLocaleTimeString()}
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button 
            onClick={refreshData}
            disabled={isRefreshing}
            className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const isPositive = stat.changeValue >= 0;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className={`w-4 h-4 ${isPositive ? 'text-green-500' : 'text-red-500'} mr-1`} />
                    <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs previous period</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {additionalMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${metric.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                  <p className="text-lg font-bold text-gray-900">{metric.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Growth Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Growth Trends</h2>
            <BarChart3 className="w-5 h-5 text-gray-600" />
          </div>
          
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Users: {data.users.toLocaleString()}</span>
                    <span>Trips: {data.trips.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(data.users / Math.max(...monthlyData.map(d => d.users))) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Destinations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Popular Destinations</h2>
            <Globe className="w-5 h-5 text-gray-600" />
          </div>
          
          <div className="space-y-4">
            {topDestinations.length > 0 ? (
              topDestinations.map((city, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <div>
                        <h4 className="font-medium text-gray-900">{city.name}</h4>
                        <p className="text-xs text-gray-600">{city.country}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-medium text-gray-900">{city.trips} trips</span>
                        <p className="text-xs text-gray-500">${city.avgBudget}</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-teal-500 h-1.5 rounded-full"
                        style={{ width: `${city.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Globe className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No destination data available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
            <Calendar className="w-5 h-5 text-gray-600" />
          </div>
          
          <div className="space-y-4">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No recent activity</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h2>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Trip Completion</span>
                <span className="text-sm font-bold text-green-600">
                  {adminAnalytics.totalTrips > 0 ? Math.round((adminAnalytics.completedTrips / adminAnalytics.totalTrips) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${adminAnalytics.totalTrips > 0 ? (adminAnalytics.completedTrips / adminAnalytics.totalTrips) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Planning Trips</span>
                <span className="text-sm font-bold text-blue-600">
                  {adminAnalytics.totalTrips > 0 ? Math.round((adminAnalytics.planningTrips / adminAnalytics.totalTrips) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${adminAnalytics.totalTrips > 0 ? (adminAnalytics.planningTrips / adminAnalytics.totalTrips) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Shared Trips</span>
                <span className="text-sm font-bold text-purple-600">
                  {adminAnalytics.totalTrips > 0 ? Math.round((adminAnalytics.sharedTrips / adminAnalytics.totalTrips) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{ width: `${adminAnalytics.totalTrips > 0 ? (adminAnalytics.sharedTrips / adminAnalytics.totalTrips) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Total Budget</span>
                <span className="text-sm font-bold text-orange-600">${adminAnalytics.totalBudget.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full" 
                  style={{ width: `${Math.min((adminAnalytics.totalBudget / 100000) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Platform Health</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600">Active Users</span>
                <span className="text-xs font-medium text-green-600">{adminAnalytics.totalUsers}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600">Countries Explored</span>
                <span className="text-xs font-medium text-blue-600">{adminAnalytics.countriesExplored}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600">Cities Explored</span>
                <span className="text-xs font-medium text-purple-600">{adminAnalytics.citiesExplored}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Avg Trip Duration</span>
                <span className="text-xs font-medium text-orange-600">{adminAnalytics.avgTripDuration} days</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Debug Info - Development Only */}
      {import.meta.env.DEV && (
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <details className="text-sm text-gray-600">
            <summary className="cursor-pointer hover:text-gray-800 font-medium">Debug Info - Admin Analytics</summary>
            <div className="mt-2 space-y-2 text-xs">
              <div><strong>Time Filter:</strong> {timeFilter}</div>
              <div><strong>Filter Date:</strong> {filteredData.filterDate.toLocaleDateString()}</div>
              <div><strong>Total Users (All Time):</strong> {allUsers.length}</div>
              <div><strong>Total Trips (All Time):</strong> {allTrips.length}</div>
              <div><strong>Filtered Users:</strong> {filteredData.filteredUsers.length}</div>
              <div><strong>Filtered Trips:</strong> {filteredData.filteredTrips.length}</div>
              <div><strong>Total Users (Filtered):</strong> {adminAnalytics.totalUsers}</div>
              <div><strong>Total Trips (Filtered):</strong> {adminAnalytics.totalTrips}</div>
              <div><strong>Cities Explored:</strong> {adminAnalytics.citiesExplored}</div>
              <div><strong>Countries Explored:</strong> {adminAnalytics.countriesExplored}</div>
              <div><strong>Completed Trips:</strong> {adminAnalytics.completedTrips}</div>
              <div><strong>Planning Trips:</strong> {adminAnalytics.planningTrips}</div>
              <div><strong>Shared Trips:</strong> {adminAnalytics.sharedTrips}</div>
              <div><strong>Total Budget:</strong> ${adminAnalytics.totalBudget.toLocaleString()}</div>
              <div><strong>Avg Trip Budget:</strong> ${adminAnalytics.avgTripBudget.toLocaleString()}</div>
              <div><strong>Avg Trip Duration:</strong> {adminAnalytics.avgTripDuration} days</div>
            </div>
          </details>
          
          <details className="text-sm text-gray-600 mt-4">
            <summary className="cursor-pointer hover:text-gray-800 font-medium">Debug Info - Previous Period Comparison</summary>
            <div className="mt-2 space-y-1 text-xs">
              <div><strong>Previous Period Users:</strong> {previousPeriodData.totalUsers}</div>
              <div><strong>Previous Period Trips:</strong> {previousPeriodData.totalTrips}</div>
              <div><strong>Previous Period Cities:</strong> {previousPeriodData.citiesExplored}</div>
              <div><strong>Previous Period Budget:</strong> ${previousPeriodData.totalBudget.toLocaleString()}</div>
            </div>
          </details>
          
          <details className="text-sm text-gray-600 mt-4">
            <summary className="cursor-pointer hover:text-gray-800 font-medium">Debug Info - Monthly Growth Trends</summary>
            <div className="mt-2 space-y-1 text-xs">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex justify-between">
                  <span><strong>{data.month}:</strong></span>
                  <span>Users: {data.users.toLocaleString()}, Trips: {data.trips.toLocaleString()}, Revenue: ${data.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
