import React, { useState } from 'react';
import { ArrowLeft, Share, Copy, Calendar, MapPin, Clock, Download, Edit } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'city-search' | 'activity-search' | 'budget' | 'profile' | 'admin';

interface ItineraryViewProps {
  onNavigate: (screen: Screen) => void;
}

const ItineraryView: React.FC<ItineraryViewProps> = ({ onNavigate }) => {
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar'>('timeline');

  const tripData = {
    title: 'European Adventure',
    description: 'A 10-day journey through historic cities and cultural landmarks',
    dates: 'March 15-25, 2024',
    duration: '10 days',
    budget: '$3,200',
    cities: ['Paris', 'Rome', 'Barcelona'],
    coverImage: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800',
    isPublic: true
  };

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
          image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=300'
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
          image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=300'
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
          image: 'https://images.pexels.com/photos/1308940/pexels-photo-1308940.jpeg?auto=compress&cs=tinysrgb&w=300'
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
          image: 'https://images.pexels.com/photos/2675266/pexels-photo-2675266.jpeg?auto=compress&cs=tinysrgb&w=300'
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
          image: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=300'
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => onNavigate('trips')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">{tripData.title}</h1>
            <p className="text-gray-600 mt-1">{tripData.description}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors">
              <Share className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              onClick={() => onNavigate('itinerary-builder')}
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
            src={tripData.coverImage}
            alt={tripData.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center space-x-4 mb-2">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">{tripData.dates}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">{tripData.cities.join(', ')}</span>
              </div>
            </div>
            <p className="text-2xl font-bold">${getTotalCost().toLocaleString()} Total Budget</p>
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
          </div>

          {tripData.isPublic && (
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">Public Trip</span>
              <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 transition-colors">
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
                    <div key={activity.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-4">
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
                            <span className="text-lg font-bold text-green-600">{activity.cost}</span>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itinerary.map((day, dayIndex) => (
              <div key={dayIndex} className="border border-gray-200 rounded-xl p-4">
                <div className="text-center mb-4 pb-3 border-b border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">{day.day}</h3>
                  <p className="text-sm text-gray-600">{new Date(day.date).toLocaleDateString()}</p>
                  <p className="text-sm font-medium text-blue-600">{day.city}</p>
                </div>
                
                <div className="space-y-3">
                  {day.activities.map((activity) => {
                    const activityStyle = activityTypes[activity.type as keyof typeof activityTypes];
                    return (
                      <div key={activity.id} className="p-3 rounded-lg border border-gray-100">
                        <div className="flex items-center space-x-2 mb-1">
                          <span>{activityStyle.icon}</span>
                          <span className="text-sm font-medium text-gray-900">{activity.title}</span>
                        </div>
                        <div className="text-xs text-gray-600 flex items-center justify-between">
                          <span>{activity.time}</span>
                          <span className="font-medium text-green-600">{activity.cost}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ItineraryView;