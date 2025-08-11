import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Users, MapPin, TrendingUp, Calendar, Globe, DollarSign } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';

interface AdminDashboardProps {
  onNavigate: (screen: any) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const [timeFilter, setTimeFilter] = useState('30d');
  const navigate = useNavigate();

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

  const stats = [
    { label: 'Total Users', value: '12,547', change: '+8.2%', color: 'text-blue-600', bg: 'bg-blue-100', icon: Users },
    { label: 'Active Trips', value: '3,284', change: '+12.1%', color: 'text-green-600', bg: 'bg-green-100', icon: MapPin },
    { label: 'Cities Explored', value: '1,847', change: '+5.7%', color: 'text-purple-600', bg: 'bg-purple-100', icon: Globe },
    { label: 'Avg Trip Budget', value: '$2,845', change: '+3.2%', color: 'text-orange-600', bg: 'bg-orange-100', icon: DollarSign }
  ];

  const topCities = [
    { name: 'Paris', country: 'France', trips: 1247, percentage: 85, image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { name: 'Tokyo', country: 'Japan', trips: 1089, percentage: 72, image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { name: 'New York', country: 'USA', trips: 945, percentage: 61, image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { name: 'London', country: 'UK', trips: 823, percentage: 55, image: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=100' },
    { name: 'Rome', country: 'Italy', trips: 756, percentage: 48, image: 'https://images.pexels.com/photos/1701595/pexels-photo-1701595.jpeg?auto=compress&cs=tinysrgb&w=100' }
  ];

  const recentActivity = [
    { user: 'John Doe', action: 'Created trip to "European Adventure"', time: '2 minutes ago' },
    { user: 'Sarah Smith', action: 'Shared itinerary for "Asian Explorer"', time: '5 minutes ago' },
    { user: 'Mike Johnson', action: 'Added activity to "California Coast"', time: '8 minutes ago' },
    { user: 'Emma Wilson', action: 'Updated budget for "Nordic Adventure"', time: '12 minutes ago' },
    { user: 'David Brown', action: 'Completed trip to "Mediterranean Tour"', time: '15 minutes ago' }
  ];

  const monthlyData = [
    { month: 'Jan', users: 8500, trips: 2100 },
    { month: 'Feb', users: 9200, trips: 2400 },
    { month: 'Mar', users: 10100, trips: 2800 },
    { month: 'Apr', users: 11200, trips: 3100 },
    { month: 'May', users: 12100, trips: 3400 },
    { month: 'Jun', users: 12547, trips: 3284 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">Monitor platform performance and user engagement</p>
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
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                    <span className="text-sm text-gray-500 ml-1">vs last month</span>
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
                      style={{ width: `${(data.users / 15000) * 100}%` }}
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
            {topCities.map((city, index) => (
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
                    <span className="text-sm font-medium text-gray-900">{city.trips} trips</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-teal-500 h-1.5 rounded-full"
                      style={{ width: `${city.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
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
            {recentActivity.map((activity, index) => (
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
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Stats</h2>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">User Engagement</span>
                <span className="text-sm font-bold text-green-600">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Trip Completion</span>
                <span className="text-sm font-bold text-blue-600">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Public Itineraries</span>
                <span className="text-sm font-bold text-purple-600">45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Platform Health</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600">Server Uptime</span>
                <span className="text-xs font-medium text-green-600">99.9%</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600">Avg Response Time</span>
                <span className="text-xs font-medium text-blue-600">142ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Active Sessions</span>
                <span className="text-xs font-medium text-orange-600">2,847</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
