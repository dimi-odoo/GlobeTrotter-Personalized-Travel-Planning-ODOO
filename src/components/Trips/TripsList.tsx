import React, { useEffect, useState } from 'react';
import { apiFetch } from '../../utils/api';
import { MapPin, Calendar, Image as ImageIcon } from 'lucide-react';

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

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch<Trip[]>('/api/trips/');
        setTrips(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load trips');
      }
    })();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Your Trips</h1>
      {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
      
      {trips.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No trips yet. Create your first trip to get started!</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => (
            <div 
              key={trip.id} 
              className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onNavigate('itinerary-builder')}
            >
              {/* Cover Image */}
              <div className="h-32 bg-gray-100 relative">
                {trip.cover_image ? (
                  <img
                    src={trip.cover_image}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ImageIcon className="w-8 h-8" />
                  </div>
                )}
                {trip.is_public && (
                  <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    Public
                  </div>
                )}
              </div>
              
              {/* Trip Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {trip.title}
                </h3>
                
                {trip.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {trip.description}
                  </p>
                )}
                
                <div className="space-y-2 text-sm text-gray-500">
                  {trip.start_date && trip.end_date && (
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                      </span>
                    </div>
                  )}
                  
                  {trip.destinations && (
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{trip.destinations}</span>
                    </div>
                  )}
                  
                  {trip.estimated_budget && (
                    <div className="text-green-600 font-medium">
                      ${trip.estimated_budget.toLocaleString()}
                    </div>
                  )}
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
