import React, { useState } from 'react';
import { Plus, Calendar, MapPin, Users, MoreVertical, Edit, Trash2, Eye, Share } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'budget' | 'profile' | 'admin';

interface TripsListProps {
  onNavigate: (screen: Screen) => void;
}

const TripsList: React.FC<TripsListProps> = ({ onNavigate }) => {
  const [selectedTrip, setSelectedTrip] = useState<number | null>(null);

  const trips = [
    {
      id: 1,
      title: 'European Adventure',
      description: 'A 10-day journey through historic cities',
      destinations: ['Paris', 'Rome', 'Barcelona'],
      dates: 'Mar 15 - Mar 25, 2024',
      duration: '10 days',
      budget: '$3,200',
      image: 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'In Progress',
      isPublic: true,
      collaborators: 2
    },
    {
      id: 2,
      title: 'Asian Explorer',
      description: 'Modern cities and ancient traditions',
      destinations: ['Tokyo', 'Seoul', 'Singapore'],
      dates: 'Apr 10 - Apr 20, 2024',
      duration: '11 days',
      budget: '$4,500',
      image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'Planning',
      isPublic: false,
      collaborators: 1
    },
    {
      id: 3,
      title: 'California Coast',
      description: 'Road trip along the Pacific Coast',
      destinations: ['San Francisco', 'Los Angeles', 'San Diego'],
      dates: 'May 5 - May 15, 2024',
      duration: '10 days',
      budget: '$2,800',
      image: 'https://images.pexels.com/photos/417054/pexels-photo-417054.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'Draft',
      isPublic: false,
      collaborators: 0
    },
    {
      id: 4,
      title: 'Nordic Adventure',
      description: 'Midnight sun and northern lights',
      destinations: ['Stockholm', 'Oslo', 'Copenhagen'],
      dates: 'Jun 1 - Jun 12, 2024',
      duration: '12 days',
      budget: '$3,800',
      image: 'https://images.pexels.com/photos/1130109/pexels-photo-1130109.jpeg?auto=compress&cs=tinysrgb&w=600',
      status: 'Completed',
      isPublic: true,
      collaborators: 3
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress':
        return 'bg-green-100 text-green-800';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800';
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">My Trips</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage and organize your travel adventures</p>
        </div>
        <button
          onClick={() => onNavigate('create-trip')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium flex items-center justify-center space-x-2 transition-colors w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>New Trip</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-6 sm:mb-8 bg-gray-100 rounded-xl p-1 overflow-x-auto">
        {['All Trips', 'In Progress', 'Planning', 'Completed'].map((tab) => (
          <button
            key={tab}
            className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              tab === 'All Trips'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Trips List */}
      <div className="space-y-3 sm:space-y-4">
        {trips.map((trip) => (
          <div key={trip.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row">
              {/* Trip Image */}
              <div className="relative w-full h-48 sm:w-48 sm:h-32 flex-shrink-0">
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                    {trip.status}
                  </span>
                </div>
              </div>

              {/* Trip Content */}
              <div className="flex-1 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{trip.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{trip.description}</p>

                    {/* Trip Details Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs sm:text-sm">{trip.destinations.slice(0, 2).join(', ')}
                          {trip.destinations.length > 2 && ` +${trip.destinations.length - 2} more`}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs sm:text-sm">{trip.duration}</span>
                      </div>
                      <div className="font-medium text-blue-600 text-sm">{trip.budget}</div>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                      <div className="flex items-center space-x-2 sm:space-x-4">
                        {trip.isPublic && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Public</span>
                        )}
                        {trip.collaborators > 0 && (
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="text-xs text-gray-600">{trip.collaborators} collaborators</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between sm:justify-end space-x-2">
                        <button
                          onClick={() => onNavigate('itinerary-view')}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          View Trip
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setSelectedTrip(selectedTrip === trip.id ? null : trip.id)}
                            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                          >
                            <MoreVertical className="w-4 h-4 text-gray-600" />
                          </button>
                          
                          {selectedTrip === trip.id && (
                            <div className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                              <button
                                onClick={() => onNavigate('itinerary-view')}
                                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Eye className="w-4 h-4" />
                                <span>View Details</span>
                              </button>
                              <button
                                onClick={() => onNavigate('shared-itinerary')}
                                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Share className="w-4 h-4" />
                                <span>Public View</span>
                              </button>
                              <button
                                onClick={() => onNavigate('itinerary-builder')}
                                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Edit className="w-4 h-4" />
                                <span>Edit Trip</span>
                              </button>
                              <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                <Share className="w-4 h-4" />
                                <span>Share</span>
                              </button>
                              <div className="border-t border-gray-200 my-1"></div>
                              <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                <Trash2 className="w-4 h-4" />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (if no trips) */}
      {trips.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <MapPin className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg sm:text-xl font-medium text-gray-900 mb-2">No trips yet</h3>
          <p className="text-sm sm:text-base text-gray-600 mb-6">Create your first trip to start planning your adventure</p>
          <button
            onClick={() => onNavigate('create-trip')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium flex items-center justify-center space-x-2 mx-auto transition-colors w-full sm:w-auto"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Create Your First Trip</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default TripsList;
