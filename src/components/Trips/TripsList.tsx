import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../../utils/api';
import { MapPin, Calendar, Image as ImageIcon, Plus, Eye, Edit, Share, MoreVertical, Clock, DollarSign, Users } from 'lucide-react';
import { ROUTES } from '../../utils/navigation';

interface TripsListProps {
  onNavigate: (screen: any) => void;
}

interface Trip {
  id: number;
  title: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  destinations?: string;
  estimated_budget?: number;
  cover_image?: string;
  is_public: boolean;
}

const TripsList: React.FC<TripsListProps> = ({ onNavigate }) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiFetch<Trip[]>('/trips/');
      setTrips(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load trips');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTripDuration = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleTripClick = (trip: Trip) => {
    // Store the selected trip in localStorage for other components to access
    localStorage.setItem('currentTrip', JSON.stringify(trip));
    // Navigate to itinerary view for the specific trip
    navigate(ROUTES.ITINERARY_VIEW);
  };

  const handleEditTrip = (trip: Trip, e: React.MouseEvent) => {
    e.stopPropagation();
    // Store the selected trip in localStorage for the itinerary builder
    localStorage.setItem('currentTrip', JSON.stringify(trip));
    navigate(ROUTES.ITINERARY_BUILDER);
  };

  const handleViewTrip = (trip: Trip, e: React.MouseEvent) => {
    e.stopPropagation();
    // Store the selected trip in localStorage for the itinerary view
    localStorage.setItem('currentTrip', JSON.stringify(trip));
    navigate(ROUTES.ITINERARY_VIEW);
  };

  const handleShareTrip = (trip: Trip, e: React.MouseEvent) => {
    e.stopPropagation();
    if (trip.is_public) {
      // Store the selected trip in localStorage for the shared itinerary view
      localStorage.setItem('currentTrip', JSON.stringify(trip));
      navigate(ROUTES.SHARED_ITINERARY);
    } else {
      // Show a message that the trip needs to be public to share
      alert('Make your trip public to share it with others');
    }
  };

  const handleCreateTrip = () => {
    navigate(ROUTES.CREATE_TRIP);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your trips...</p>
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
          <h1 className="text-3xl font-bold text-gray-900">Your Trips</h1>
          <p className="text-gray-600 mt-1">Plan, organize, and share your adventures</p>
        </div>
        <button
          onClick={handleCreateTrip}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Trip</span>
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700">{error}</p>
        </div>
      )}
      
      {trips.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ImageIcon className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No trips yet</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start planning your next adventure by creating your first trip. You can add destinations, activities, and share your itinerary with friends.
          </p>
          <button
            onClick={handleCreateTrip}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2 mx-auto"
          >
            <Plus className="w-5 h-5" />
            <span>Create Your First Trip</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => (
            <div 
              key={trip.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group"
              onClick={() => handleTripClick(trip)}
            >
              {/* Cover Image */}
              <div className="h-48 bg-gray-100 relative overflow-hidden">
                {trip.cover_image ? (
                  <img
                    src={trip.cover_image}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-50 to-gray-100">
                    <ImageIcon className="w-12 h-12" />
                  </div>
                )}
                
                {/* Public Badge */}
                {trip.is_public && (
                  <div className="absolute top-3 right-3 bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>Public</span>
                  </div>
                )}

                {/* Action Buttons Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={(e) => handleViewTrip(trip, e)}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                      title="View Trip"
                    >
                      <Eye className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      onClick={(e) => handleEditTrip(trip, e)}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                      title="Edit Trip"
                    >
                      <Edit className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      onClick={(e) => handleShareTrip(trip, e)}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                      title="Share Trip"
                    >
                      <Share className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Trip Info */}
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 text-lg">
                  {trip.title}
                </h3>
                
                {trip.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {trip.description}
                  </p>
                )}
                
                <div className="space-y-3">
                  {/* Dates and Duration */}
                  {trip.start_date && trip.end_date && (
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(trip.start_date)} - {formatDate(trip.end_date)}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{getTripDuration(trip.start_date, trip.end_date)} days</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Destinations */}
                  {trip.destinations && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{trip.destinations}</span>
                    </div>
                  )}
                  
                  {/* Budget */}
                  {trip.estimated_budget && (
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-green-600">
                        ${trip.estimated_budget.toLocaleString()}
                      </span>
                      <span className="text-gray-500">budget</span>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => handleViewTrip(trip, e)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      View Details
                    </button>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      // Show more options menu
                    }}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Stats */}
      {trips.length > 0 && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">{trips.length}</div>
            <div className="text-sm text-gray-600">Total Trips</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {trips.filter(t => t.is_public).length}
            </div>
            <div className="text-sm text-gray-600">Public Trips</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {trips.reduce((total, trip) => {
                if (trip.start_date && trip.end_date) {
                  return total + getTripDuration(trip.start_date, trip.end_date);
                }
                return total;
              }, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Days</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">
              ${trips.reduce((total, trip) => total + (trip.estimated_budget || 0), 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Budget</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripsList;
