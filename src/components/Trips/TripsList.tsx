import React, { useEffect, useState } from 'react';
import { apiFetch } from '../../utils/api';
import { MapPin, Calendar, Image as ImageIcon, Plus, Eye, Edit, Trash2, Globe, Lock } from 'lucide-react';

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

  const getDaysBetween = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Trips</h1>
          <p className="text-gray-600">Manage and view all your travel plans</p>
        </div>
        <button
          onClick={() => onNavigate('create-trip')}
          className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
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
        <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ImageIcon className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No trips yet</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start planning your next adventure by creating your first trip. 
            You can add destinations, activities, and manage your itinerary.
          </p>
          <button
            onClick={() => onNavigate('create-trip')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 mx-auto transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Create Your First Trip</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {trips.map((trip) => (
            <div 
              key={trip.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 cursor-pointer group"
              onClick={() => onNavigate('itinerary-builder')}
            >
              <div className="flex flex-col md:flex-row">
                {/* Cover Image */}
                <div className="md:w-48 h-48 md:h-auto bg-gray-100 relative flex-shrink-0">
                  {trip.cover_image ? (
                    <img
                      src={trip.cover_image}
                      alt={trip.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <ImageIcon className="w-12 h-12" />
                    </div>
                  )}
                  {/* Public/Private Badge */}
                  <div className="absolute top-3 left-3">
                    {trip.is_public ? (
                      <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <Globe className="w-3 h-3" />
                        <span>Public</span>
                      </div>
                    ) : (
                      <div className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <Lock className="w-3 h-3" />
                        <span>Private</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Trip Info */}
                <div className="flex-1 p-6">
                  <div className="flex flex-col h-full">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {trip.title}
                        </h3>
                        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      {trip.description && (
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {trip.description}
                        </p>
                      )}
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                        {trip.start_date && trip.end_date && (
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <div>
                              <div className="font-medium">
                                {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                              </div>
                              <div className="text-xs text-gray-500">
                                {getDaysBetween(trip.start_date, trip.end_date)} days
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {trip.destinations && (
                          <div className="flex items-center space-x-2 text-gray-600">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <div>
                              <div className="font-medium">Destinations</div>
                              <div className="text-xs text-gray-500 truncate max-w-32">
                                {trip.destinations}
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {trip.estimated_budget && (
                          <div className="text-green-600">
                            <div className="font-medium">
                              ${trip.estimated_budget.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-500">Estimated Budget</div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
                          View Details
                        </button>
                        <button className="text-gray-500 hover:text-gray-700 text-sm transition-colors">
                          Edit Trip
                        </button>
                      </div>
                      <div className="text-xs text-gray-400">
                        Trip ID: {trip.id}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TripsList;
