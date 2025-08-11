import React, { useState, useEffect } from 'react';
import { Share2, Copy, Heart, Download, MapPin, Calendar, Clock, DollarSign, Users, Star, Facebook, Twitter, Instagram, Mail, Link } from 'lucide-react';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'profile' | 'admin';

interface SharedItineraryViewProps {
  onNavigate: (screen: Screen) => void;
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

const SharedItineraryView: React.FC<SharedItineraryViewProps> = ({ onNavigate }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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
        onNavigate('trips');
      }
    } else {
      // No trip data found, redirect to trips list
      onNavigate('trips');
    }
    setIsLoading(false);
  }, [onNavigate]);

  // Sample trip data for display (in a real app, this would come from the backend)
  const tripData = {
    id: 'european-adventure-2024',
    title: trip?.title || 'Amazing Trip',
    description: trip?.description || 'A fantastic journey through beautiful destinations',
    dates: trip ? `${new Date(trip.start_date).toLocaleDateString()} - ${new Date(trip.end_date).toLocaleDateString()}` : 'TBD',
    duration: trip ? `${Math.ceil((new Date(trip.end_date).getTime() - new Date(trip.start_date).getTime()) / (1000 * 60 * 60 * 24))} days` : 'TBD',
    budget: trip?.estimated_budget ? `$${trip.estimated_budget.toLocaleString()}` : 'TBD',
    cities: trip?.destinations ? trip.destinations.split(',').map(city => city.trim()) : ['Multiple destinations'],
    coverImage: trip?.cover_image || 'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=800',
    creator: {
      name: 'John Doe',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      followers: 1247
    },
    stats: {
      likes: 89,
      shares: 23,
      views: 456,
      copies: 12
    },
    shareUrl: `https://globetrotter.app/trip/${trip?.id || 'trip'}`,
    tags: ['Travel', 'Adventure', 'Culture', 'Food', 'Exploration']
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
          image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=300',
          rating: 4.5,
          reviews: 234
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
          rating: 4.8,
          reviews: 15420
        }
      ]
    },
    {
      date: '2024-03-16',
      day: 'Day 2',
      city: 'Paris',
      activities: [
        {
          id: 3,
          title: 'Louvre Museum',
          type: 'museum',
          time: '09:00',
          duration: '4 hours',
          location: 'Rue de Rivoli',
          cost: '$20',
          description: 'Explore world-famous artworks including the Mona Lisa',
          image: 'https://images.pexels.com/photos/2675266/pexels-photo-2675266.jpeg?auto=compress&cs=tinysrgb&w=300',
          rating: 4.7,
          reviews: 8934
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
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
      <div className="min-h-screen bg-gray-50">
        <div className="text-center py-16">
          <p className="text-gray-600">No trip data found. Please select a trip from your trips list.</p>
          <button
            onClick={() => onNavigate('trips')}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium"
          >
            Back to Trips
          </button>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleCopyTrip = () => {
    // Navigate to create trip with this itinerary data
    onNavigate('create-trip');
  };

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(tripData.shareUrl);
    const text = encodeURIComponent(`Check out this amazing trip: ${tripData.title}`);
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct sharing via URL
        break;
      case 'email':
        shareUrl = `mailto:?subject=${encodeURIComponent(tripData.title)}&body=${text}%0A%0A${url}`;
        break;
      default:
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
    setShowShareModal(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(tripData.shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-gray-900">GlobeTrotter</span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => onNavigate('login')}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Sign In
              </button>
              <button
                onClick={() => onNavigate('signup')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition-colors"
              >
                Join Free
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Trip Hero */}
        <div className="relative h-80 rounded-2xl overflow-hidden mb-8">
          <img
            src={tripData.coverImage}
            alt={tripData.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{tripData.title}</h1>
                <p className="text-lg opacity-90">{tripData.description}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">${getTotalCost().toLocaleString()}</div>
                <div className="text-sm opacity-80">Total Budget</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>{tripData.dates}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>{tripData.cities.join(', ')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{tripData.duration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Creator Info & Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={tripData.creator.avatar}
                alt={tripData.creator.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-900">Created by {tripData.creator.name}</h3>
                <p className="text-sm text-gray-600">{tripData.creator.followers.toLocaleString()} followers</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="text-center">
                <div className="font-semibold text-gray-900">{tripData.stats.likes}</div>
                <div>Likes</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900">{tripData.stats.shares}</div>
                <div>Shares</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900">{tripData.stats.views}</div>
                <div>Views</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900">{tripData.stats.copies}</div>
                <div>Copies</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${
                isLiked 
                  ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{isLiked ? 'Liked' : 'Like'}</span>
            </button>
            
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            
            <button
              onClick={copyToClipboard}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${
                copied 
                  ? 'bg-green-100 text-green-600' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Copy className="w-4 h-4" />
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>
          
          <button
            onClick={handleCopyTrip}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium flex items-center space-x-2 transition-colors"
          >
            <Copy className="w-4 h-4" />
            <span>Copy This Trip</span>
          </button>
        </div>

        {/* Tags */}
        <div className="flex items-center space-x-2 mb-8">
          {tripData.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Itinerary */}
        <div className="space-y-6">
          {itinerary.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{day.day}</h2>
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span className="font-medium">{day.city}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                {day.activities.map((activity) => {
                  const activityStyle = activityTypes[activity.type as keyof typeof activityTypes];
                  return (
                    <div key={activity.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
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
                          <div className="text-right">
                            <div className="text-lg font-bold text-green-600">{activity.cost}</div>
                            <div className="flex items-center space-x-1 text-sm text-gray-600">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span>{activity.rating}</span>
                              <span>({activity.reviews.toLocaleString()})</span>
                            </div>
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
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-center text-white mt-12">
          <h2 className="text-2xl font-bold mb-4">Create Your Own Adventure</h2>
          <p className="text-blue-100 mb-6">Start planning your next trip with GlobeTrotter</p>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => onNavigate('signup')}
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors"
            >
              Get Started Free
            </button>
            <button
              onClick={() => onNavigate('city-search')}
              className="border border-white text-white px-6 py-3 rounded-xl font-medium hover:bg-white hover:text-blue-600 transition-colors"
            >
              Explore Destinations
            </button>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Share This Trip</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                onClick={() => handleShare('facebook')}
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Facebook className="w-6 h-6 text-blue-600" />
                <span className="font-medium">Facebook</span>
              </button>
              
              <button
                onClick={() => handleShare('twitter')}
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Twitter className="w-6 h-6 text-blue-400" />
                <span className="font-medium">Twitter</span>
              </button>
              
              <button
                onClick={() => handleShare('instagram')}
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Instagram className="w-6 h-6 text-pink-600" />
                <span className="font-medium">Instagram</span>
              </button>
              
              <button
                onClick={() => handleShare('email')}
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Mail className="w-6 h-6 text-gray-600" />
                <span className="font-medium">Email</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
              <input
                type="text"
                value={tripData.shareUrl}
                readOnly
                className="flex-1 bg-transparent text-sm"
              />
              <button
                onClick={copyToClipboard}
                className="text-blue-600 hover:text-blue-700"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SharedItineraryView;
