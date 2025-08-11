import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, MapPin, Clock, GripVertical, Trash2, Edit } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';

interface ItineraryBuilderProps {
  onNavigate: (screen: any) => void;
}

interface Trip {
  id: number;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  destinations?: string;
  estimated_budget?: number;
  is_public: boolean;
  cover_image?: string;
  user_id: number;
}

interface Activity {
  id: number;
  title: string;
  type: string;
  duration: string;
  cost: string;
  location: string;
  time?: string;
}

interface Day {
  date: string;
  city: string;
  activities: Activity[];
}

const ItineraryBuilder: React.FC<ItineraryBuilderProps> = ({ onNavigate }) => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [itinerary, setItinerary] = useState<Day[]>([]);
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const navigate = useNavigate();

  // Load trip data from localStorage
  useEffect(() => {
    const tripData = localStorage.getItem('currentTrip');
    if (tripData) {
      try {
        const parsedTrip = JSON.parse(tripData);
        setTrip(parsedTrip);
        
        // Generate itinerary days based on trip dates
        const startDate = new Date(parsedTrip.start_date);
        const endDate = new Date(parsedTrip.end_date);
        const days: Day[] = [];
        
        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
          days.push({
            date: d.toISOString().split('T')[0],
            city: parsedTrip.destinations?.split(',')[0]?.trim() || 'Unknown City',
            activities: []
          });
        }
        
        setItinerary(days);
      } catch (error) {
        console.error('Error parsing trip data:', error);
        // Redirect back to trips list if there's an error
        navigate(ROUTES.TRIPS);
      }
    } else {
      // No trip data found, redirect to trips list
      navigate(ROUTES.TRIPS);
    }
  }, [navigate]);

  const activityTypes = [
    { type: 'sightseeing', color: 'bg-blue-100 text-blue-800', icon: '🏛️' },
    { type: 'activity', color: 'bg-green-100 text-green-800', icon: '🎯' },
    { type: 'dining', color: 'bg-orange-100 text-orange-800', icon: '🍽️' },
    { type: 'accommodation', color: 'bg-purple-100 text-purple-800', icon: '🏨' },
    { type: 'transport', color: 'bg-gray-100 text-gray-800', icon: '🚗' },
    { type: 'museum', color: 'bg-red-100 text-red-800', icon: '🎨' }
  ];

  const getActivityStyle = (type: string) => {
    return activityTypes.find(t => t.type === type) || activityTypes[0];
  };

  const addNewDay = () => {
    const newDay: Day = {
      date: new Date(Date.now() + itinerary.length * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      city: 'New City',
      activities: []
    };
    setItinerary([...itinerary, newDay]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getTotalDayCost = (activities: Activity[]) => {
    return activities.reduce((total, activity) => {
      const cost = parseFloat(activity.cost.replace('$', '')) || 0;
      return total + cost;
    }, 0);
  };

  const handleBackToTrips = () => {
    navigate(ROUTES.TRIPS);
  };

  const handleViewItinerary = () => {
    navigate(ROUTES.ITINERARY_VIEW);
  };

  // Show loading state if trip data is not loaded
  if (!trip) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading trip data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBackToTrips}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{trip?.title || 'Loading...'}</h1>
            <p className="text-gray-600 mt-1">{trip?.description || 'Build your perfect itinerary'}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate(ROUTES.ACTIVITY_SEARCH)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Activity</span>
          </button>
          <button
            onClick={handleViewItinerary}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium transition-colors"
          >
            Preview
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {itinerary.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-xl shadow-sm border border-gray-100">
              {/* Day Header */}
              <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-teal-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold">{dayIndex + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{formatDate(day.date)}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600">{day.city}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Daily Budget</p>
                    <p className="text-xl font-bold text-blue-600">${getTotalDayCost(day.activities)}</p>
                  </div>
                </div>
              </div>

              {/* Activities */}
              <div className="p-6">
                {day.activities.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No activities planned for this day</p>
                    <button
                      onClick={() => onNavigate(ROUTES.ACTIVITY_SEARCH)}
                      className="mt-3 text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      Add your first activity
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {day.activities.map((activity, activityIndex) => {
                      const activityStyle = getActivityStyle(activity.type);
                      return (
                        <div
                          key={activity.id}
                          className="flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group"
                        >
                          <GripVertical className="w-5 h-5 text-gray-400 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity" />
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <span className="text-lg">{activityStyle.icon}</span>
                                <div>
                                  <h4 className="font-medium text-gray-900">{activity.title}</h4>
                                  <p className="text-sm text-gray-600">{activity.location}</p>
                                </div>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${activityStyle.color}`}>
                                {activity.type}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-6 text-sm text-gray-600">
                              {activity.time && (
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{activity.time}</span>
                                </div>
                              )}
                              <span>Duration: {activity.duration}</span>
                              <span className="font-medium text-green-600">{activity.cost}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-1 hover:bg-gray-200 rounded">
                              <Edit className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-1 hover:bg-red-100 rounded">
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Add Activity Button */}
                <button
                  onClick={() => onNavigate(ROUTES.ACTIVITY_SEARCH)}
                  className="w-full mt-4 border-2 border-dashed border-gray-300 rounded-xl p-4 text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Activity</span>
                </button>
              </div>
            </div>
          ))}

          {/* Add New Day */}
          <button
            onClick={addNewDay}
            className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
          >
            <Plus className="w-6 h-6" />
            <span className="text-lg font-medium">Add Another Day</span>
          </button>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Trip Overview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Trip Overview</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium">{itinerary.length} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cities</span>
                <span className="font-medium">{new Set(itinerary.map(d => d.city)).size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Activities</span>
                <span className="font-medium">{itinerary.reduce((total, day) => total + day.activities.length, 0)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Budget</span>
                  <span className="text-lg font-bold text-blue-600">
                    ${itinerary.reduce((total, day) => total + getTotalDayCost(day.activities), 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate(ROUTES.CITY_SEARCH)}
                className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Add City</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">Explore new destinations</p>
              </button>
              

            </div>
          </div>

          {/* Activity Types Legend */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Activity Types</h3>
            <div className="space-y-2">
              {activityTypes.map((type) => (
                <div key={type.type} className="flex items-center space-x-2">
                  <span>{type.icon}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${type.color}`}>
                    {type.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryBuilder;
