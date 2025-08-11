import React, { useState, useRef } from 'react';
import { ArrowLeft, Calendar, MapPin, Upload, Save, X, Image as ImageIcon } from 'lucide-react';
import { apiFetch } from '../../utils/api';

type Screen = 'login' | 'signup' | 'dashboard' | 'trips' | 'create-trip' | 'itinerary-builder' | 'itinerary-view' | 'shared-itinerary' | 'city-search' | 'activity-search' | 'profile' | 'admin';

interface CreateTripProps {
  onNavigate: (screen: Screen) => void;
}

const CreateTrip: React.FC<CreateTripProps> = ({ onNavigate }) => {
  const [tripData, setTripData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    destinations: '',
    budget: '',
    isPublic: false
  });
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableDestinations = ['Paris', 'Rome', 'Barcelona', 'London', 'Amsterdam', 'Berlin', 'Vienna',
    'Tokyo', 'Bangkok', 'Singapore', 'Seoul', 'Hong Kong', 'Mumbai', 'Bali',
    'New York', 'Los Angeles', 'Toronto', 'Vancouver', 'Chicago', 'Miami',
    'Sydney', 'Melbourne', 'Auckland', 'Perth',
    'Rio de Janeiro', 'Buenos Aires', 'Lima', 'Santiago',
    'Cape Town', 'Cairo', 'Marrakech', 'Nairobi']


  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: string, value: string | boolean) => {
    setTripData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileSelect = (file: File) => {
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }

      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }

      setCoverImage(file);
      setError(null);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setCoverImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const removeCoverImage = () => {
    setCoverImage(null);
    setCoverImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      let coverImageUrl: string | undefined = undefined;

      // If there's a cover image, upload it to Cloudinary first
      if (coverImage) {
<<<<<<< HEAD
        const formData = new FormData();
        formData.append('file', coverImage);

        const uploadResponse = await apiFetch<{ url: string }>('/upload/cover-image', {
          method: 'POST',
          body: formData,
          isFormData: true
        });

        coverImageUrl = uploadResponse.url;
=======
        try {
          const formData = new FormData();
          formData.append('file', coverImage);
          
          const uploadResponse = await apiFetch<{ url: string }>('/upload/cover-image', {
            method: 'POST',
            body: formData,
            isFormData: true
          });
          
          coverImageUrl = uploadResponse.url;
        } catch (uploadError) {
          console.warn('Failed to upload cover image, continuing without it:', uploadError);
          // Continue without the cover image
        }
>>>>>>> 08c2dfe1a35beabc1bebe673b8ef275e21b94914
      }

      const payload = {
        title: tripData.title,
        description: tripData.description || undefined,
        start_date: tripData.startDate,
        end_date: tripData.endDate,
        destinations: tripData.destinations,
        estimated_budget: tripData.budget ? Number(String(tripData.budget).replace(/[^0-9.]/g, '')) : undefined,
        is_public: tripData.isPublic,
        cover_image: coverImageUrl
      };
      
      // Validate required fields
      if (!tripData.title.trim()) {
        throw new Error('Trip title is required');
      }
      if (!tripData.startDate) {
        throw new Error('Start date is required');
      }
      if (!tripData.endDate) {
        throw new Error('End date is required');
      }
      if (new Date(tripData.startDate) >= new Date(tripData.endDate)) {
        throw new Error('End date must be after start date');
      }
      
      const response = await apiFetch('/trips/', { method: 'POST', body: JSON.stringify(payload) });
      
      // Store the created trip data in localStorage so the itinerary builder can access it
      localStorage.setItem('currentTrip', JSON.stringify(response));
      
      onNavigate('itinerary-builder');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create trip');
    } finally {
      setIsLoading(false);
    }
  };

  const inspirationImages = [
    'https://images.pexels.com/photos/1194713/pexels-photo-1194713.jpeg?auto=compress&cs=tinysrgb&w=200',
    'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=200',
    'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=200',
    'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=200',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={() => onNavigate('trips')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Trip</h1>
          <p className="text-gray-600 mt-1">Plan your next adventure</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
            {/* Trip Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Trip Title *
              </label>
              <input
                id="title"
                type="text"
                value={tripData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="e.g., European Summer Adventure"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                value={tripData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Describe your trip plans, goals, or any special notes..."
              />
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    id="startDate"
                    type="date"
                    value={tripData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
                  End Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    id="endDate"
                    type="date"
                    value={tripData.endDate}
                    onChange={(e) => handleInputChange('endDate', e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Destinations */}
            <div>
              <label htmlFor="destinations" className="block text-sm font-medium text-gray-700 mb-2">
                Destinations *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  id="destinations"
                  list="destination-suggestions"
                  type="text"
                  value={tripData.destinations}
                  required
                  onChange={(e) => handleInputChange('destinations', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="e.g., Paris, Rome, Barcelona (separate with commas)"
                />
                <datalist id="destination-suggestions">
                  {availableDestinations.map(dest => (
                    <option key={dest} value={dest} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Budget */}
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Budget
              </label>
              <input
                id="budget"
                type="text"
                value={tripData.budget}
                onChange={(e) => handleInputChange('budget', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="e.g., $3000"
              />
            </div>

            {/* Cover Photo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cover Photo
              </label>

              {coverImagePreview ? (
                <div className="relative">
                  <img
                    src={coverImagePreview}
                    alt="Cover preview"
                    className="w-full h-48 object-cover rounded-xl border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={removeCoverImage}
                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${isDragOver
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className={`w-8 h-8 mx-auto mb-2 ${isDragOver ? 'text-blue-500' : 'text-gray-400'
                    }`} />
                  <p className={`text-sm mb-1 ${isDragOver ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                    {isDragOver ? 'Drop your image here' : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-xs text-gray-500">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />

              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            {/* Privacy Settings */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-medium text-gray-900">Make trip public</h4>
                <p className="text-sm text-gray-600">Allow others to view and copy your itinerary</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={tripData.isPublic}
                  onChange={(e) => handleInputChange('isPublic', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Form Actions */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2 disabled:opacity-50 transition-colors"
              >
                <Save className="w-5 h-5" />
                <span>{isLoading ? 'Creating...' : 'Create Trip'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('trips')}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium transition-colors"
              >
                Cancel
              </button>
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Travel Tips */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Planning Tips</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Research visa requirements early</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Book accommodations 2-3 months ahead</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Add 20% buffer to your budget</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Check local weather patterns</span>
              </li>
            </ul>
          </div>

          {/* Inspiration */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Get Inspired</h3>
            <div className="grid grid-cols-2 gap-3">
              {inspirationImages.map((image, index) => (
                <div key={index} className="relative group cursor-pointer">
                  <img
                    src={image}
                    alt={`Inspiration ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('city-search')}
              className="w-full mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Explore Destinations →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTrip;
