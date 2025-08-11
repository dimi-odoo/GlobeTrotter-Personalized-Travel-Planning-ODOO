import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share, Copy, Calendar, MapPin, Clock, Download, Edit, GripVertical, MoreVertical, Eye, EyeOff } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';

interface ItineraryViewProps {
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

const ItineraryView: React.FC<ItineraryViewProps> = ({ onNavigate }) => {
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar' | 'list'>('timeline');
  const [isDragging, setIsDragging] = useState(false);
  const [draggedActivity, setDraggedActivity] = useState<number | null>(null);
  const [showDetails, setShowDetails] = useState<{[key: number]: boolean}>({});
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Load trip data from localStorage
  useEffect(() => {
    const tripData = localStorage.getItem('currentTrip');
    if (tripData) {
      try {
        const parsedTrip = JSON.parse(tripData);
        setTrip(parsedTrip);
      } catch (error) {
        console.error('Error parsing trip data:', error);
        // Redirect back to trips list if there's an error
        navigate(ROUTES.TRIPS);
      }
    } else {
      // No trip data found, redirect to trips list
      navigate(ROUTES.TRIPS);
    }
    setIsLoading(false);
  }, [navigate]);

  const handleBackToTrips = () => {
    navigate(ROUTES.TRIPS);
  };

  const handleEditItinerary = () => {
    navigate(ROUTES.ITINERARY_BUILDER);
  };

  const handleShareItinerary = () => {
    if (trip?.is_public) {
      navigate(ROUTES.SHARED_ITINERARY);
    } else {
      alert('Make your trip public to share it with others');
    }
  };

  // Sample itinerary data (in a real app, this would come from the backend)
  const itinerary = [
    {
      date: '2024-03-15',
      day: 'Day 1',
      city: 'Paris',
      activities: [
        {
          id: 1,
          title: 'Arrival & Check-in',
          type: 'accommodation',
          time: '14:00',
          duration: '2 hours',
          location: 'Hotel Le Marais',
          cost: '$150',
          description: 'Arrive at Charles de Gaulle Airport and check into hotel',
          image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=300',
          notes: 'Remember to have passport and booking confirmation ready'
        },
        {
          id: 2,
          title: 'Eiffel Tower Visit',
          type: 'sightseeing',
          time: '16:30',
          duration: '3 hours',
          location: 'Champ de Mars',
          cost: '$25',
          description: 'Visit the iconic Eiffel Tower and enjoy sunset views',
          image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=300',
          notes: 'Book tickets in advance to avoid long queues'
        },
        {
          id: 3,
          title: 'Seine River Cruise',
          type: 'activity',
          time: '20:00',
          duration: '1.5 hours',
          location: 'Pont Neuf',
          cost: '$18',
          description: 'Evening cruise along the Seine with dinner',
          image: 'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=300',
          notes: 'Dress warmly for evening cruise'
        }
      ]
    },
    {
      date: '2024-03-16',
      day: 'Day 2',
      city: 'Paris',
      activities: [
        {
          id: 4,
          title: 'Louvre Museum',
          type: 'museum',
          time: '09:00',
          duration: '4 hours',
          location: 'Rue de Rivoli',
          cost: '$20',
          description: 'Explore world-famous artworks including the Mona Lisa',
          image: 'https://images.pexels.com/photos/2675266/pexels-photo-2675266.jpeg?auto=compress&cs=tinysrgb&w=300',
          notes: 'Free entry on first Sunday of month'
        },
        {
          id: 5,
          title: 'Lunch at Café de Flore',
          type: 'dining',
          time: '13:00',
          duration: '1.5 hours',
          location: 'Saint-Germain',
          cost: '$45',
          description: 'Traditional French lunch at historic café',
          image: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=300',
          notes: 'Try the croque monsieur'
        }
      ]
    },
    {
      date: '2024-03-17',
      day: 'Day 3',
      city: 'Rome',
      activities: [
        {
          id: 6,
          title: 'Colosseum Tour',
          type: 'sightseeing',
          time: '10:00',
          duration: '3 hours',
          location: 'Piazza del Colosseo',
          cost: '$30',
          description: 'Explore the ancient Roman amphitheater',
          image: 'https://images.pexels.com/photos/1701595/pexels-photo-1701595.jpeg?auto=compress&cs=tinysrgb&w=300',
          notes: 'Book guided tour for better experience'
        }
      ]
    }
  ];

  const activityTypes = {
    sightseeing: { color: 'bg-blue-100 text-blue-800', icon: '🏛️' },
    activity: { color: 'bg-green-100 text-green-800', icon: '🎯' },
    dining: { color: 'bg-orange-100 text-orange-800', icon: '🍽️' },
    accommodation: { color: 'bg-purple-100 text-purple-800', icon: '🏨' },
    museum: { color: 'bg-red-100 text-red-800', icon: '🎨' },
    transport: { color: 'bg-gray-100 text-gray-800', icon: '🚗' }
  };

  const getTotalCost = () => {
    return itinerary.reduce((total, day) => 
      total + day.activities.reduce((dayTotal, activity) => 
        dayTotal + parseFloat(activity.cost.replace('$', '')), 0), 0);
  };

  const handleDragStart = (activityId: number) => {
    setIsDragging(true);
    setDraggedActivity(activityId);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setDraggedActivity(null);
  };

  const toggleActivityDetails = (activityId: number) => {
    setShowDetails(prev => ({
      ...prev,
      [activityId]: !prev[activityId]
    }));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(trip?.title || 'Trip URL');
    // You could add a toast notification here
  };

  const generateCalendarDays = () => {
    if (!trip) return [];
    
    const startDate = new Date(trip.start_date);
    const endDate = new Date(trip.end_date);
    const days = [];
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      days.push(new Date(d));
    }
    return days;
  };

  const getActivitiesForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return itinerary.find(day => day.date === dateStr)?.activities || [];
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading trip data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-600">No trip data found. Please select a trip from your trips list.</p>
          <button
            onClick={() => onNavigate(ROUTES.TRIPS)}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium"
          >
            Back to Trips
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={handleBackToTrips}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">{trip.title}</h1>
            <p className="text-gray-600 mt-1">{trip.description || 'Your amazing adventure'}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button 
              onClick={handleShareItinerary}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
            >
              <Share className="w-4 h-4" />
              <span>Public View</span>
            </button>
            <button 
              onClick={copyToClipboard}
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
            >
              <Share className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              onClick={handleEditItinerary}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </button>
          </div>
        </div>

        {/* Trip Hero */}
        <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
          <img
            src={trip.cover_image || 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800'}
            alt={trip.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center space-x-4 mb-2">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">
                  {new Date(trip.start_date).toLocaleDateString()} - {new Date(trip.end_date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">{trip.destinations || 'Multiple destinations'}</span>
              </div>
            </div>
            <p className="text-2xl font-bold">${trip.estimated_budget?.toLocaleString() || getTotalCost().toLocaleString()} Total Budget</p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-1 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'timeline'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Timeline View
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'calendar'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Calendar View
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              List View
            </button>
          </div>

          {trip.is_public && (
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">Public Trip</span>
              <button 
                onClick={copyToClipboard}
                className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 transition-colors"
              >
                <Copy className="w-3 h-3" />
                <span>Copy Trip</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Timeline View */}
      {viewMode === 'timeline' && (
        <div className="space-y-8">
          {itinerary.map((day, dayIndex) => (
            <div key={dayIndex} className="relative">
              {/* Timeline Line */}
              {dayIndex !== itinerary.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-full bg-gray-200"></div>
              )}

              {/* Day Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center relative z-10">
                  <span className="text-white font-bold">{dayIndex + 1}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{day.day}</h2>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <span>{new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{day.city}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activities */}
              <div className="ml-20 space-y-4">
                {day.activities.map((activity, activityIndex) => {
                  const activityStyle = activityTypes[activity.type as keyof typeof activityTypes];
                  return (
                    <div 
                      key={activity.id} 
                      className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all ${
                        isDragging && draggedActivity === activity.id ? 'opacity-50 scale-95' : ''
                      }`}
                      draggable
                      onDragStart={() => handleDragStart(activity.id)}
                      onDragEnd={handleDragEnd}
                    >
                      <div className="flex items-start space-x-4">
                        <GripVertical className="w-5 h-5 text-gray-400 cursor-grab mt-1" />
                        <img
                          src={activity.image}
                          alt={activity.title}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{activityStyle.icon}</span>
                              <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${activityStyle.color}`}>
                                {activity.type}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-lg font-bold text-green-600">{activity.cost}</span>
                              <button
                                onClick={() => toggleActivityDetails(activity.id)}
                                className="p-1 hover:bg-gray-100 rounded"
                              >
                                {showDetails[activity.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 mb-3">{activity.description}</p>
                          
                          <div className="flex items-center space-x-6 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{activity.time}</span>
                            </div>
                            <span>Duration: {activity.duration}</span>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4" />
                              <span>{activity.location}</span>
                            </div>
                          </div>

                          {/* Expandable Details */}
                          {showDetails[activity.id] && (
                            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                              <h4 className="font-medium text-gray-900 mb-2">Notes & Tips</h4>
                              <p className="text-sm text-gray-600">{activity.notes}</p>
                              <div className="mt-3 flex items-center space-x-3">
                                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                  View on Map
                                </button>
                                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                  Book Now
                                </button>
                                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                  Add to Favorites
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center py-2 text-sm font-medium text-gray-600">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {generateCalendarDays().map((date, index) => {
              const activities = getActivitiesForDate(date);
              const isToday = date.toDateString() === new Date().toDateString();
              const isTripDay = activities.length > 0;
              
              return (
                <div 
                  key={index} 
                  className={`min-h-32 p-2 border border-gray-200 rounded-lg ${
                    isToday ? 'bg-blue-50 border-blue-300' : ''
                  } ${isTripDay ? 'bg-green-50' : ''}`}
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    {date.getDate()}
                  </div>
                  
                  {activities.map((activity, actIndex) => {
                    const activityStyle = activityTypes[activity.type as keyof typeof activityTypes];
                    return (
                      <div 
                        key={actIndex}
                        className={`text-xs p-1 rounded mb-1 cursor-pointer hover:bg-white transition-colors ${
                          activityStyle.color
                        }`}
                        title={`${activity.time} - ${activity.title}`}
                      >
                        <div className="font-medium truncate">{activity.time}</div>
                        <div className="truncate">{activity.title}</div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {itinerary.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-4 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">{day.day} - {day.city}</h3>
                <p className="text-sm text-gray-600">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
              </div>
              
              <div className="divide-y divide-gray-100">
                {day.activities.map((activity, activityIndex) => {
                  const activityStyle = activityTypes[activity.type as keyof typeof activityTypes];
                  return (
                    <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg">{activityStyle.icon}</span>
                          <div>
                            <h4 className="font-medium text-gray-900">{activity.title}</h4>
                            <p className="text-sm text-gray-600">{activity.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">{activity.time}</div>
                          <div className="font-medium text-green-600">{activity.cost}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItineraryView;
