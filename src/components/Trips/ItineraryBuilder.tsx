import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, MapPin, Clock, GripVertical, Trash2, Edit, Save, Loader2 } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';
import { 
  Trip, 
  Itinerary, 
  Activity, 
  getTrip, 
  updateTrip, 
  getItineraries, 
  createItinerary, 
  updateItinerary, 
  deleteItinerary,
  getActivities,
  createActivity,
  deleteActivity
} from '../../utils/api';

interface ItineraryBuilderProps {
  onNavigate: (screen: any) => void;
}

interface Day {
  id?: number;
  date: string;
  city: string;
  activities: Activity[];
  isNew?: boolean;
}

const ItineraryBuilder: React.FC<ItineraryBuilderProps> = ({ onNavigate }) => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [itinerary, setItinerary] = useState<Day[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Load trip and itinerary data
  useEffect(() => {
    const loadTripData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const tripData = localStorage.getItem('currentTrip');
        if (!tripData) {
          navigate(ROUTES.TRIPS);
          return;
        }

        const parsedTrip = JSON.parse(tripData);
        const tripId = parsedTrip.id;
        
        // Load trip from database
        const tripFromDb = await getTrip(tripId);
        setTrip(tripFromDb);
        
        // Load itineraries from database
        const itineraries = await getItineraries(tripId);
        
        // Generate days based on trip dates and existing itineraries
        const startDate = new Date(tripFromDb.start_date);
        const endDate = new Date(tripFromDb.end_date);
        const days: Day[] = [];
        
        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
          const dateStr = d.toISOString().split('T')[0];
          const existingItinerary = itineraries.find(i => i.date === dateStr);
          
          if (existingItinerary) {
            // Load activities for this itinerary
            const activities = await getActivities(existingItinerary.id);
            days.push({
              id: existingItinerary.id,
              date: dateStr,
              city: existingItinerary.city || tripFromDb.destinations?.split(',')[0]?.trim() || 'Unknown City',
              activities: activities
            });
          } else {
            days.push({
              date: dateStr,
              city: tripFromDb.destinations?.split(',')[0]?.trim() || 'Unknown City',
              activities: [],
              isNew: true
            });
          }
        }
        
        setItinerary(days);
      } catch (error) {
        console.error('Error loading trip data:', error);
        setError('Failed to load trip data. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTripData();
  }, [navigate]);

  // Handle selected activity from ActivitySearch
  useEffect(() => {
    const selectedActivity = localStorage.getItem('selectedActivity');
    if (selectedActivity) {
      try {
        const activityData = JSON.parse(selectedActivity);
        const selectedDayIndex = localStorage.getItem('selectedDayIndex');
        
        if (selectedDayIndex !== null) {
          const dayIndex = parseInt(selectedDayIndex);
          addActivityToDay(dayIndex, activityData);
        }
        
        // Clean up
        localStorage.removeItem('selectedActivity');
        localStorage.removeItem('selectedDayIndex');
      } catch (error) {
        console.error('Error processing selected activity:', error);
      }
    }
  }, [itinerary]); // Re-run when itinerary changes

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

  const addNewDay = async () => {
    if (!trip) return;

    try {
      // Calculate the next date after the last day
      const lastDay = itinerary[itinerary.length - 1];
      const lastDate = new Date(lastDay.date);
      const nextDate = new Date(lastDate);
      nextDate.setDate(nextDate.getDate() + 1);
      
      const newDateStr = nextDate.toISOString().split('T')[0];
      
      // Create new itinerary in database
      const newItinerary = await createItinerary({
        trip_id: trip.id,
        date: newDateStr,
        city: 'New City'
      });

      const newDay: Day = {
        id: newItinerary.id,
        date: newDateStr,
        city: 'New City',
        activities: []
      };

      setItinerary([...itinerary, newDay]);
      
      // Update trip end date
      await updateTrip(trip.id, {
        ...trip,
        end_date: newDateStr
      });
      
      // Update local trip state
      setTrip(prev => prev ? { ...prev, end_date: newDateStr } : null);
      
    } catch (error) {
      console.error('Error adding new day:', error);
      setError('Failed to add new day. Please try again.');
    }
  };

  const saveItinerary = async () => {
    if (!trip) return;

    try {
      setIsSaving(true);
      setError(null);

      // Save all new itineraries and update existing ones
      for (const day of itinerary) {
        if (day.isNew && !day.id) {
          // Create new itinerary
          await createItinerary({
            trip_id: trip.id,
            date: day.date,
            city: day.city
          });
        } else if (day.id) {
          // Update existing itinerary
          await updateItinerary(day.id, {
            date: day.date,
            city: day.city
          });
        }
      }

      // Update trip with new end date if needed
      const lastDay = itinerary[itinerary.length - 1];
      if (lastDay && lastDay.date !== trip.end_date) {
        await updateTrip(trip.id, {
          ...trip,
          end_date: lastDay.date
        });
        setTrip(prev => prev ? { ...prev, end_date: lastDay.date } : null);
      }

      // Clear isNew flags
      setItinerary(prev => prev.map(day => ({ ...day, isNew: false })));
      
    } catch (error) {
      console.error('Error saving itinerary:', error);
      setError('Failed to save itinerary. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const addActivityToDay = async (dayIndex: number, activityData: any) => {
    if (!trip || !itinerary[dayIndex]) return;

    try {
      const day = itinerary[dayIndex];
      
      // Create activity in database
      const newActivity = await createActivity({
        itinerary_id: day.id || 0, // This will be updated after saving
        name: activityData.title,
        description: activityData.description,
        category: activityData.type.toLowerCase(),
        location: activityData.city,
        duration_minutes: parseInt(activityData.duration.split(' ')[0]) * 60, // Convert hours to minutes
        cost_amount: parseFloat(activityData.price.replace('$', '')),
        currency: 'USD',
        image_url: activityData.image,
        is_featured: false
      });

      // Update local state
      const updatedItinerary = [...itinerary];
      updatedItinerary[dayIndex].activities.push(newActivity);
      setItinerary(updatedItinerary);

    } catch (error) {
      console.error('Error adding activity:', error);
      setError('Failed to add activity. Please try again.');
    }
  };

  const removeActivity = async (dayIndex: number, activityId: number) => {
    try {
      // Delete from database
      await deleteActivity(activityId);

      // Update local state
      const updatedItinerary = [...itinerary];
      updatedItinerary[dayIndex].activities = updatedItinerary[dayIndex].activities.filter(
        activity => activity.id !== activityId
      );
      setItinerary(updatedItinerary);

    } catch (error) {
      console.error('Error removing activity:', error);
      setError('Failed to remove activity. Please try again.');
    }
  };

  const removeDay = async (dayIndex: number) => {
    const day = itinerary[dayIndex];
    if (!day) return;

    try {
      // Delete from database if it exists
      if (day.id) {
        await deleteItinerary(day.id);
      }

      // Update local state
      const updatedItinerary = itinerary.filter((_, index) => index !== dayIndex);
      setItinerary(updatedItinerary);

    } catch (error) {
      console.error('Error removing day:', error);
      setError('Failed to remove day. Please try again.');
    }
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
      return total + (activity.cost_amount || 0);
    }, 0);
  };

  const handleBackToTrips = () => {
    navigate(ROUTES.TRIPS);
  };

  const handleViewItinerary = () => {
    navigate(ROUTES.ITINERARY_VIEW);
  };

  const handleAddActivity = (dayIndex: number) => {
    // Store the selected day index for activity search
    localStorage.setItem('selectedDayIndex', dayIndex.toString());
    onNavigate(ROUTES.ACTIVITY_SEARCH);
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading trip data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-red-800 mb-2">Error</h3>
          <p className="text-red-700">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p className="text-gray-600">No trip data found.</p>
          <button
            onClick={handleBackToTrips}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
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
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBackToTrips}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{trip.title}</h1>
            <p className="text-gray-600 mt-1">{trip.description || 'Build your perfect itinerary'}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={saveItinerary}
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSaving ? 'Saving...' : 'Save'}</span>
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
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Daily Budget</p>
                      <p className="text-xl font-bold text-blue-600">${getTotalDayCost(day.activities)}</p>
                    </div>
                    {itinerary.length > 1 && (
                      <button
                        onClick={() => removeDay(dayIndex)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Remove day"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    )}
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
                      onClick={() => handleAddActivity(dayIndex)}
                      className="mt-3 text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      Add your first activity
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {day.activities.map((activity, activityIndex) => {
                      const activityStyle = getActivityStyle(activity.category);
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
                                  <h4 className="font-medium text-gray-900">{activity.name}</h4>
                                  <p className="text-sm text-gray-600">{activity.location}</p>
                                </div>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${activityStyle.color}`}>
                                {activity.category}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-6 text-sm text-gray-600">
                              {activity.time && (
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{activity.time}</span>
                                </div>
                              )}
                              <span>Duration: {activity.duration_minutes ? `${Math.floor(activity.duration_minutes / 60)}h` : 'N/A'}</span>
                              <span className="font-medium text-green-600">${activity.cost_amount || 0}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => removeActivity(dayIndex, activity.id!)}
                              className="p-1 hover:bg-red-100 rounded"
                              title="Remove activity"
                            >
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
                  onClick={() => handleAddActivity(dayIndex)}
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
