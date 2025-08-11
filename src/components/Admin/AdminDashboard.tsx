import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, MapPin, Globe, DollarSign, RefreshCw } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';
import { 
  getAllUsers, 
  getAllTrips, 
  UserProfile, 
  Trip
} from '../../utils/api';

interface AdminDashboardProps {
  onNavigate: (screen: any) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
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
      
      // Fetch ALL users and ALL trips data from database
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

  // Calculate real metrics from database data
  const calculateMetrics = () => {
    // Total users from database
    const totalUsers = allUsers.length;
    
    // Total trips from database
    const totalTrips = allTrips.length;
    
    // Unique cities from trip destinations
    const uniqueCities = new Set<string>();
    allTrips.forEach(trip => {
      if (trip.destinations) {
        const parts = trip.destinations.split(', ');
        if (parts.length >= 1) {
          uniqueCities.add(parts[0].trim());
        }
      }
    });
    
    // Total budget from all trips
    const totalBudget = allTrips.reduce((sum, trip) => {
      return sum + (trip.estimated_budget || 0);
    }, 0);
    
    // Average budget per trip
    const averageBudget = totalTrips > 0 ? Math.round(totalBudget / totalTrips) : 0;
    
    // Average budget per user
    const averageBudgetPerUser = totalUsers > 0 ? Math.round(totalBudget / totalUsers) : 0;
    
    // Count trips by status (completed vs planning)
    const completedTrips = allTrips.filter(trip => {
      if (!trip.end_date) return false;
      const endDate = new Date(trip.end_date);
      return endDate < new Date();
    }).length;
    
    const planningTrips = allTrips.filter(trip => {
      if (!trip.start_date) return false;
      const startDate = new Date(trip.start_date);
      return startDate > new Date();
    }).length;
    
    // Count public/shared trips
    const sharedTrips = allTrips.filter(trip => trip.is_public).length;
    
    return {
      totalUsers,
      totalTrips,
      uniqueCities: uniqueCities.size,
      totalBudget,
      averageBudget,
      averageBudgetPerUser,
      completedTrips,
      planningTrips,
      sharedTrips
    };
  };

  const metrics = calculateMetrics();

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">
            Real-time platform statistics from database
            {lastRefresh && (
              <span className="ml-2 text-sm text-gray-500">
                • Last updated: {lastRefresh.toLocaleTimeString()}
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={refreshData}
            disabled={isRefreshing}
            className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Refreshing...' : 'Refresh Data'}</span>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Main Stats - Real data from database */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metrics.totalUsers.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">Registered users</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Trips</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metrics.totalTrips.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">Created trips</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Cities Added</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{metrics.uniqueCities.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">Unique destinations</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Budget</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">${metrics.averageBudget.toLocaleString()}</p>
              <p className="text-sm text-gray-500 mt-1">Per trip</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Budget Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Budget Planned</p>
              <p className="text-lg font-bold text-gray-900">${metrics.totalBudget.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Average Budget per User</p>
              <p className="text-lg font-bold text-gray-900">${metrics.averageBudgetPerUser.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Trips</p>
              <p className="text-lg font-bold text-gray-900">{metrics.totalTrips.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        {/* Trip Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Trip Status</h2>
            <MapPin className="w-5 h-5 text-gray-600" />
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Completed Trips</span>
                <span className="text-sm font-bold text-green-600">
                  {metrics.totalTrips > 0 ? Math.round((metrics.completedTrips / metrics.totalTrips) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${metrics.totalTrips > 0 ? (metrics.completedTrips / metrics.totalTrips) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{metrics.completedTrips} out of {metrics.totalTrips} trips</p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Planning Trips</span>
                <span className="text-sm font-bold text-blue-600">
                  {metrics.totalTrips > 0 ? Math.round((metrics.planningTrips / metrics.totalTrips) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${metrics.totalTrips > 0 ? (metrics.planningTrips / metrics.totalTrips) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{metrics.planningTrips} out of {metrics.totalTrips} trips</p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Shared Trips</span>
                <span className="text-sm font-bold text-purple-600">
                  {metrics.totalTrips > 0 ? Math.round((metrics.sharedTrips / metrics.totalTrips) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{ width: `${metrics.totalTrips > 0 ? (metrics.sharedTrips / metrics.totalTrips) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{metrics.sharedTrips} out of {metrics.totalTrips} trips</p>
            </div>
          </div>
        </div>


      </div>

      {/* Platform Health Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Platform Health Summary</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{metrics.totalUsers}</div>
            <div className="text-sm text-gray-600">Total Users</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{metrics.totalTrips}</div>
            <div className="text-sm text-gray-600">Total Trips</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{metrics.uniqueCities}</div>
            <div className="text-sm text-gray-600">Cities Explored</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">${metrics.totalBudget.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Budget</div>
          </div>
        </div>
      </div>

      {/* Debug Info - Development Only */}
      {import.meta.env.DEV && (
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <details className="text-sm text-gray-600">
            <summary className="cursor-pointer hover:text-gray-800 font-medium">Debug Info - Real Database Data</summary>
            <div className="mt-2 space-y-2 text-xs">
              <div><strong>Total Users:</strong> {metrics.totalUsers}</div>
              <div><strong>Total Trips:</strong> {metrics.totalTrips}</div>
              <div><strong>Unique Cities:</strong> {metrics.uniqueCities}</div>
              <div><strong>Total Budget:</strong> ${metrics.totalBudget.toLocaleString()}</div>
              <div><strong>Average Budget per Trip:</strong> ${metrics.averageBudget.toLocaleString()}</div>
              <div><strong>Average Budget per User:</strong> ${metrics.averageBudgetPerUser.toLocaleString()}</div>
              <div><strong>Completed Trips:</strong> {metrics.completedTrips}</div>
              <div><strong>Planning Trips:</strong> {metrics.planningTrips}</div>
              <div><strong>Shared Trips:</strong> {metrics.sharedTrips}</div>
            </div>
          </details>
          
          <details className="text-sm text-gray-600 mt-4">
            <summary className="cursor-pointer hover:text-gray-800 font-medium">Debug Info - Raw Data Counts</summary>
            <div className="mt-2 space-y-1 text-xs">
              <div><strong>Users Array Length:</strong> {allUsers.length}</div>
              <div><strong>Trips Array Length:</strong> {allTrips.length}</div>
              <div><strong>Last Refresh:</strong> {lastRefresh.toLocaleString()}</div>
            </div>
          </details>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
