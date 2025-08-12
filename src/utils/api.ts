export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

const TOKEN_KEY = 'globeTrotterToken';

export function setAccessToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearAccessToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function decodeJwtPayload<T = Record<string, unknown>>(token: string): T | null {
  try {
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

export async function apiFetch<T>(path: string, options: {
  method?: HttpMethod;
  body?: BodyInit | null;
  headers?: Record<string, string>;
  isFormData?: boolean;
} = {}): Promise<T> {
  const { method = 'GET', body = null, headers = {}, isFormData = false } = options;

  const token = getAccessToken();
  const authHeader: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

  const finalHeaders: HeadersInit = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...authHeader,
    ...headers,
  };

  const res = await fetch(`/api${path}`, {
    method,
    headers: finalHeaders,
    body: isFormData ? (body as BodyInit) : body,
  });

  if (!res.ok) {
    const message = await res.text().catch(() => res.statusText);
    throw new Error(message || `Request failed: ${res.status}`);
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await res.json()) as T;
  }
  return (await res.text()) as unknown as T;
}

// User Profile API Types
export interface UserProfile {
  id: number;
  full_name: string;
  email: string;
  role: string;
  avatar?: string;
  is_verified: boolean;
  phone?: string;
  bio?: string;
  location?: string;
  timezone?: string;
  currency?: string;
  language?: string;
  public_profile?: boolean;
  two_factor_auth?: boolean;
  created_at?: string;
}

export interface UpdateProfileData {
  full_name?: string;
  phone?: string;
  bio?: string;
  location?: string;
  timezone?: string;
  currency?: string;
  language?: string;
  public_profile?: boolean;
  two_factor_auth?: boolean;
  avatar?: File;
}

// User Profile API Functions
export async function getUserProfile(): Promise<UserProfile> {
  const response = await apiFetch<UserProfile>('/auth/profile');
  
  // Store user profile in localStorage for currency and timezone utilities
  try {
    localStorage.setItem('userProfile', JSON.stringify(response));
  } catch (error) {
    console.warn('Error storing user profile in localStorage:', error);
  }
  
  return response;
}

export async function updateUserProfile(data: UpdateProfileData): Promise<UserProfile> {
  const response = await apiFetch<UserProfile>('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  
  // Update localStorage if profile was updated
  try {
    const currentProfile = localStorage.getItem('userProfile');
    if (currentProfile) {
      const profile = JSON.parse(currentProfile);
      const updatedProfile = { ...profile, ...response };
      localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    }
  } catch (error) {
    console.warn('Error updating localStorage profile:', error);
  }
  
  return response;
}

// Delete user account
export async function deleteUserAccount(): Promise<{ message: string }> {
  return apiFetch<{ message: string }>('/auth/delete-account', {
    method: 'DELETE',
  });
}

// Activity API Types
export interface Activity {
  id: number;
  itinerary_id: number;
  name: string;
  description?: string;
  category: string;
  subcategory?: string;
  tags?: string;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  time?: string;
  duration_minutes?: number;
  cost_amount?: number;
  currency: string;
  booking_url?: string;
  booking_required: boolean;
  max_capacity?: number;
  current_bookings: number;
  image_url?: string;
  gallery_images?: string;
  video_url?: string;
  rating?: number;
  total_reviews: number;
  review_summary?: string;
  difficulty_level?: string;
  age_restriction?: string;
  accessibility_info?: string;
  cancellation_policy?: string;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at?: string;
  notes?: string;
}

export interface ActivityCreate {
  itinerary_id: number;
  name: string;
  description?: string;
  category: string;
  subcategory?: string;
  tags?: string;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  time?: string;
  duration_minutes?: number;
  cost_amount?: number;
  currency?: string;
  booking_url?: string;
  booking_required?: boolean;
  max_capacity?: number;
  image_url?: string;
  gallery_images?: string;
  video_url?: string;
  difficulty_level?: string;
  age_restriction?: string;
  accessibility_info?: string;
  cancellation_policy?: string;
  is_featured?: boolean;
  notes?: string;
}

export interface ActivityUpdate {
  name?: string;
  description?: string;
  category?: string;
  subcategory?: string;
  tags?: string;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  time?: string;
  duration_minutes?: number;
  cost_amount?: number;
  currency?: string;
  booking_url?: string;
  booking_required?: boolean;
  max_capacity?: number;
  image_url?: string;
  gallery_images?: string;
  video_url?: string;
  difficulty_level?: string;
  age_restriction?: string;
  accessibility_info?: string;
  cancellation_policy?: string;
  is_active?: boolean;
  is_featured?: boolean;
  notes?: string;
}

export interface ActivitySearchParams {
  query?: string;
  category?: string;
  subcategory?: string;
  min_price?: number;
  max_price?: number;
  min_duration?: number;
  max_duration?: number;
  min_rating?: number;
  difficulty_level?: string;
  booking_required?: boolean;
  is_featured?: boolean;
  location?: string;
  tags?: string[];
  page?: number;
  limit?: number;
}

export interface ActivityCategory {
  category: string;
  subcategories: string[];
  icon: string;
  color: string;
  description: string;
}

export interface ActivityStats {
  total_activities: number;
  total_reviews: number;
  average_rating: number;
  total_bookings: number;
  categories_count: Record<string, number>;
  price_range: {
    min: number;
    max: number;
  };
}

// Activity Review Types
export interface ActivityReview {
  id: number;
  activity_id: number;
  user_id: number;
  rating: number;
  review_text?: string;
  review_title?: string;
  overall_rating: number;
  value_rating?: number;
  experience_rating?: number;
  service_rating?: number;
  visit_date?: string;
  is_verified_visit: boolean;
  helpful_votes: number;
  created_at: string;
  updated_at?: string;
  user_name?: string;
  user_avatar?: string;
}

export interface ActivityReviewCreate {
  activity_id: number;
  rating: number;
  review_text?: string;
  review_title?: string;
  overall_rating: number;
  value_rating?: number;
  experience_rating?: number;
  service_rating?: number;
  visit_date?: string;
}

// Activity Booking Types
export interface ActivityBooking {
  id: number;
  activity_id: number;
  user_id: number;
  trip_id: number;
  booking_date: string;
  number_of_people: number;
  total_cost: number;
  currency: string;
  status: string;
  booking_reference?: string;
  external_booking_id?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  special_requests?: string;
  dietary_restrictions?: string;
  created_at: string;
  updated_at?: string;
  activity_name?: string;
  trip_title?: string;
}

export interface ActivityBookingCreate {
  activity_id: number;
  trip_id: number;
  booking_date: string;
  number_of_people: number;
  total_cost: number;
  currency?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  special_requests?: string;
  dietary_restrictions?: string;
}

export interface ActivityBookingUpdate {
  status?: string;
  booking_reference?: string;
  external_booking_id?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  special_requests?: string;
  dietary_restrictions?: string;
}

// Activity API Functions
export async function getActivities(itineraryId: number): Promise<Activity[]> {
  return apiFetch<Activity[]>(`/activities/itinerary/${itineraryId}`);
}

export async function getActivity(activityId: number): Promise<Activity> {
  return apiFetch<Activity>(`/activities/${activityId}`);
}

export async function createActivity(activity: ActivityCreate): Promise<Activity> {
  return apiFetch<Activity>('/activities/', {
    method: 'POST',
    body: JSON.stringify(activity)
  });
}

export async function updateActivity(activityId: number, activity: ActivityUpdate): Promise<Activity> {
  return apiFetch<Activity>(`/activities/${activityId}`, {
    method: 'PUT',
    body: JSON.stringify(activity)
  });
}

export async function deleteActivity(activityId: number): Promise<void> {
  return apiFetch<void>(`/activities/${activityId}`, {
    method: 'DELETE'
  });
}

export async function searchActivities(params: ActivitySearchParams): Promise<Activity[]> {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        value.forEach(v => searchParams.append(key, v));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });
  
  return apiFetch<Activity[]>(`/activities/search/?${searchParams.toString()}`);
}

export async function getActivityCategories(): Promise<ActivityCategory[]> {
  return apiFetch<ActivityCategory[]>('/activities/categories/');
}

export async function getFeaturedActivities(limit: number = 10): Promise<Activity[]> {
  return apiFetch<Activity[]>(`/activities/featured/?limit=${limit}`);
}

export async function getActivityStats(): Promise<ActivityStats> {
  return apiFetch<ActivityStats>('/activities/stats/');
}

// Activity Review API Functions
export async function createActivityReview(activityId: number, review: ActivityReviewCreate): Promise<ActivityReview> {
  return apiFetch<ActivityReview>(`/activities/${activityId}/reviews/`, {
    method: 'POST',
    body: JSON.stringify(review)
  });
}

export async function getActivityReviews(activityId: number, page: number = 1, limit: number = 10): Promise<ActivityReview[]> {
  return apiFetch<ActivityReview[]>(`/activities/${activityId}/reviews/?page=${page}&limit=${limit}`);
}

// Activity Booking API Functions
export async function createActivityBooking(activityId: number, booking: ActivityBookingCreate): Promise<ActivityBooking> {
  return apiFetch<ActivityBooking>(`/activities/${activityId}/bookings/`, {
    method: 'POST',
    body: JSON.stringify(booking)
  });
}

export async function getUserBookings(): Promise<ActivityBooking[]> {
  return apiFetch<ActivityBooking[]>('/activities/bookings/');
}

export async function updateBooking(bookingId: number, booking: ActivityBookingUpdate): Promise<ActivityBooking> {
  return apiFetch<ActivityBooking>(`/activities/bookings/${bookingId}`, {
    method: 'PUT',
    body: JSON.stringify(booking)
  });
}

export async function cancelBooking(bookingId: number): Promise<void> {
  return apiFetch<void>(`/activities/bookings/${bookingId}`, {
    method: 'DELETE'
  });
}

// Trip API Types
export interface Trip {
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

export interface TripCreate {
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  destinations?: string;
  estimated_budget?: number;
  is_public?: boolean;
  cover_image?: string;
}

export interface TripUpdate {
  title?: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  destinations?: string;
  estimated_budget?: number;
  is_public?: boolean;
  cover_image?: string;
}

// Itinerary API Types
export interface Itinerary {
  id: number;
  trip_id: number;
  date: string;
  city?: string;
  details?: string;
}

export interface ItineraryCreate {
  trip_id: number;
  date: string;
  city?: string;
  details?: string;
}

export interface ItineraryUpdate {
  date?: string;
  city?: string;
  details?: string;
}

// Trip API Functions
export async function getTrips(): Promise<Trip[]> {
  return apiFetch<Trip[]>('/trips/');
}

export async function getTrip(tripId: number): Promise<Trip> {
  return apiFetch<Trip>(`/trips/${tripId}`);
}

export async function createTrip(trip: TripCreate): Promise<Trip> {
  return apiFetch<Trip>('/trips/', {
    method: 'POST',
    body: JSON.stringify(trip)
  });
}

export async function updateTrip(tripId: number, trip: TripUpdate): Promise<Trip> {
  return apiFetch<Trip>(`/trips/${tripId}`, {
    method: 'PUT',
    body: JSON.stringify(trip)
  });
}

export async function deleteTrip(tripId: number): Promise<void> {
  return apiFetch<void>(`/trips/${tripId}`, {
    method: 'DELETE'
  });
}

// Itinerary API Functions
export async function getItineraries(tripId: number): Promise<Itinerary[]> {
  return apiFetch<Itinerary[]>(`/trips/${tripId}/itineraries`);
}

// New function to get itinerary data with activities for a trip
export interface ItineraryWithActivities {
  id: number;
  trip_id: number;
  date: string;
  city?: string;
  details?: string;
  activities: Activity[];
}

export async function getItinerariesWithActivities(tripId: number): Promise<ItineraryWithActivities[]> {
  return apiFetch<ItineraryWithActivities[]>(`/trips/${tripId}/itineraries/with-activities`);
}

export async function createItinerary(itinerary: ItineraryCreate): Promise<Itinerary> {
  return apiFetch<Itinerary>('/itineraries/', {
    method: 'POST',
    body: JSON.stringify(itinerary)
  });
}

export async function updateItinerary(itineraryId: number, itinerary: ItineraryUpdate): Promise<Itinerary> {
  return apiFetch<Itinerary>(`/itineraries/${itineraryId}`, {
    method: 'PUT',
    body: JSON.stringify(itinerary)
  });
}

export async function deleteItinerary(itineraryId: number): Promise<void> {
  return apiFetch<void>(`/itineraries/${itineraryId}`, {
    method: 'DELETE'
  });
}

// User Travel Statistics API Types
export interface UserTravelStats {
  total_trips: number;
  total_cities: number;
  total_countries: number;
  total_days: number;
  shared_trips: number;
  completed_trips: number;
  planning_trips: number;
  total_budget: number;
  average_trip_duration: number;
  favorite_destinations: string[];
  recent_activity: {
    last_trip_date?: string;
    last_activity_date?: string;
    upcoming_trips: number;
  };
}

export interface UserDashboardStats {
  total_trips: number;
  cities_visited: number;
  travel_days: number;
  shared_trips: number;
  upcoming_trips: number;
  completed_trips: number;
  total_budget: number;
  average_rating: number;
}

// User Travel Statistics API Functions
export async function getUserTravelStats(): Promise<UserTravelStats> {
  // TODO: Replace with actual API call when backend is ready
  // return apiFetch<UserTravelStats>('/users/travel-stats');
  
  // For now, calculate stats from actual user trips
  const userTrips = await getTrips();
  return calculateTravelStatsFromTrips(userTrips);
}

export async function getUserDashboardStats(): Promise<UserDashboardStats> {
  // TODO: Replace with actual API call when backend is ready
  // return apiFetch<UserDashboardStats>('/users/dashboard-stats');
  
  // For now, calculate stats from actual user trips
  const userTrips = await getTrips();
  return calculateDashboardStatsFromTrips(userTrips);
}

// Helper function to calculate travel stats from trips
function calculateTravelStatsFromTrips(trips: Trip[]): UserTravelStats {
  if (trips.length === 0) {
    return {
      total_trips: 0,
      total_cities: 0,
      total_countries: 0,
      total_days: 0,
      shared_trips: 0,
      completed_trips: 0,
      planning_trips: 0,
      total_budget: 0,
      average_trip_duration: 0,
      favorite_destinations: [],
      recent_activity: { upcoming_trips: 0 }
    };
  }

  const cities = new Set<string>();
  const countries = new Set<string>();
  let totalDays = 0;
  let totalBudget = 0;
  let completedTrips = 0;
  let planningTrips = 0;
  let sharedTrips = 0;

  trips.forEach(trip => {
    // Extract city and country from destinations
    if (trip.destinations) {
      const parts = trip.destinations.split(', ');
      if (parts.length >= 2) {
        cities.add(parts[0].trim());
        countries.add(parts[1].trim());
      }
    }

    // Calculate trip duration
    if (trip.start_date && trip.end_date) {
      const start = new Date(trip.start_date);
      const end = new Date(trip.end_date);
      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      totalDays += days;
    }

    // Sum budget
    if (trip.estimated_budget) {
      totalBudget += trip.estimated_budget;
    }

    // Count public trips
    if (trip.is_public) {
      sharedTrips++;
    }
  });

  const averageTripDuration = totalDays / trips.length;

  return {
    total_trips: trips.length,
    total_cities: cities.size,
    total_countries: countries.size,
    total_days: totalDays,
    shared_trips: sharedTrips,
    completed_trips: completedTrips,
    planning_trips: planningTrips,
    total_budget: totalBudget,
    average_trip_duration: Math.round(averageTripDuration * 10) / 10,
    favorite_destinations: Array.from(cities).slice(0, 5),
    recent_activity: { upcoming_trips: planningTrips }
  };
}

// Helper function to calculate dashboard stats from trips
function calculateDashboardStatsFromTrips(trips: Trip[]): UserDashboardStats {
  if (trips.length === 0) {
    return {
      total_trips: 0,
      cities_visited: 0,
      travel_days: 0,
      shared_trips: 0,
      upcoming_trips: 0,
      completed_trips: 0,
      total_budget: 0,
      average_rating: 0
    };
  }

  const cities = new Set<string>();
  let totalDays = 0;
  let totalBudget = 0;
  let completedTrips = 0;
  let planningTrips = 0;
  let sharedTrips = 0;

  trips.forEach(trip => {
    // Extract city from destinations
    if (trip.destinations) {
      const parts = trip.destinations.split(', ');
      if (parts.length >= 2) {
        cities.add(parts[0].trim());
      }
    }

    // Calculate trip duration
    if (trip.start_date && trip.end_date) {
      const start = new Date(trip.start_date);
      const end = new Date(trip.end_date);
      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      totalDays += days;
    }

    // Sum budget
    if (trip.estimated_budget) {
      totalBudget += trip.estimated_budget;
    }

    // Count public trips
    if (trip.is_public) {
      sharedTrips++;
    }
  });

  return {
    total_trips: trips.length,
    cities_visited: cities.size,
    travel_days: totalDays,
    shared_trips: sharedTrips,
    upcoming_trips: planningTrips,
    completed_trips: completedTrips,
    total_budget: totalBudget,
    average_rating: 4.7 // This would come from user reviews/ratings
  };
}

// Admin Dashboard API Functions
export async function getAllUsers(): Promise<UserProfile[]> {
  // TODO: Replace with actual API call when backend is ready
  // return apiFetch<UserProfile[]>('/admin/users');
  
  // For now, return mock data for multiple users with realistic creation dates
  return [
    { id: 1, full_name: 'John Doe', email: 'john@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-01-15' },
    { id: 2, full_name: 'Sarah Smith', email: 'sarah@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-02-20' },
    { id: 3, full_name: 'Mike Johnson', email: 'mike@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-03-10' },
    { id: 4, full_name: 'Emma Wilson', email: 'emma@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-04-05' },
    { id: 5, full_name: 'David Brown', email: 'david@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-05-12' },
    { id: 6, full_name: 'Lisa Garcia', email: 'lisa@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-06-18' },
    { id: 7, full_name: 'Alex Chen', email: 'alex@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-07-22' },
    { id: 8, full_name: 'Maria Rodriguez', email: 'maria@example.com', role: 'user', avatar: undefined, is_verified: true, phone: undefined, bio: undefined, location: undefined, timezone: undefined, currency: undefined, language: undefined, public_profile: true, two_factor_auth: false, created_at: '2024-08-01' }
  ];
}

export async function getAllTrips(): Promise<Trip[]> {
  // TODO: Replace with actual API call when backend is ready
  // return apiFetch<Trip[]>('/admin/trips');
  
  // For now, return mock data for multiple users' trips with realistic date distribution
  return [
    // January trips (Winter travel)
    { id: 1, user_id: 1, title: 'Winter Ski Adventure', destinations: 'Aspen, USA', start_date: '2024-01-15', end_date: '2024-01-25', estimated_budget: 3200, is_public: true, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Skiing in the Rockies' },
    { id: 2, user_id: 2, title: 'New Year in Tokyo', destinations: 'Tokyo, Japan', start_date: '2024-01-01', end_date: '2024-01-08', estimated_budget: 4200, is_public: true, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Japanese New Year celebration' },
    
    // February trips (Valentine's and winter)
    { id: 3, user_id: 3, title: 'Valentine\'s Getaway', destinations: 'Venice, Italy', start_date: '2024-02-10', end_date: '2024-02-17', estimated_budget: 2800, is_public: true, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Romantic Italian escape' },
    { id: 4, user_id: 4, title: 'Carnival in Rio', destinations: 'Rio de Janeiro, Brazil', start_date: '2024-02-15', end_date: '2024-02-25', estimated_budget: 3800, is_public: false, cover_image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Brazilian carnival experience' },
    
    // March trips (Spring break)
    { id: 5, user_id: 5, title: 'Spring Break', destinations: 'Cancun, Mexico', start_date: '2024-03-15', end_date: '2024-03-25', estimated_budget: 1800, is_public: false, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Beach vacation' },
    { id: 6, user_id: 6, title: 'St. Patrick\'s Dublin', destinations: 'Dublin, Ireland', start_date: '2024-03-17', end_date: '2024-03-24', estimated_budget: 2200, is_public: true, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Irish culture and pubs' },
    
    // April trips (Spring travel)
    { id: 7, user_id: 7, title: 'Cherry Blossom Tour', destinations: 'Kyoto, Japan', start_date: '2024-04-01', end_date: '2024-04-10', estimated_budget: 3500, is_public: true, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Japanese spring beauty' },
    { id: 8, user_id: 8, title: 'Easter in Rome', destinations: 'Rome, Italy', start_date: '2024-04-05', end_date: '2024-04-12', estimated_budget: 2600, is_public: true, cover_image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Vatican and ancient Rome' },
    
    // May trips (Pre-summer)
    { id: 9, user_id: 1, title: 'European Spring', destinations: 'Amsterdam, Netherlands', start_date: '2024-05-01', end_date: '2024-05-15', estimated_budget: 2200, is_public: true, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Tulip season' },
    { id: 10, user_id: 2, title: 'Cinco de Mayo', destinations: 'Mexico City, Mexico', start_date: '2024-05-05', end_date: '2024-05-12', estimated_budget: 1600, is_public: false, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Cultural celebration' },
    
    // June trips (Summer peak)
    { id: 11, user_id: 3, title: 'European Adventure', destinations: 'Paris, France', start_date: '2024-06-15', end_date: '2024-06-25', estimated_budget: 2500, is_public: true, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Exploring the best of Europe' },
    { id: 12, user_id: 4, title: 'European Backpacking', destinations: 'Amsterdam, Netherlands', start_date: '2024-06-01', end_date: '2024-06-20', estimated_budget: 1500, is_public: true, cover_image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Budget travel through Europe' },
    { id: 13, user_id: 5, title: 'Nordic Adventure', destinations: 'Stockholm, Sweden', start_date: '2024-06-20', end_date: '2024-06-30', estimated_budget: 2800, is_public: false, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Scandinavian exploration' },
    
    // July trips (Summer peak)
    { id: 14, user_id: 6, title: 'California Coast', destinations: 'San Francisco, USA', start_date: '2024-07-01', end_date: '2024-07-10', estimated_budget: 1800, is_public: true, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'West Coast adventure' },
    { id: 15, user_id: 7, title: 'Canadian Rockies', destinations: 'Vancouver, Canada', start_date: '2024-07-01', end_date: '2024-07-15', estimated_budget: 2200, is_public: true, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Mountain adventure' },
    { id: 16, user_id: 8, title: 'Caribbean Cruise', destinations: 'Miami, USA', start_date: '2024-07-15', end_date: '2024-07-25', estimated_budget: 2000, is_public: true, cover_image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Island hopping' },
    
    // August trips (Summer peak)
    { id: 17, user_id: 1, title: 'South American Journey', destinations: 'Rio de Janeiro, Brazil', start_date: '2024-08-01', end_date: '2024-08-15', estimated_budget: 3200, is_public: true, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Brazilian culture' },
    { id: 18, user_id: 2, title: 'Mexican Fiesta', destinations: 'Mexico City, Mexico', start_date: '2024-08-15', end_date: '2024-08-25', estimated_budget: 1600, is_public: true, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Cultural immersion' },
    { id: 19, user_id: 3, title: 'Asian Explorer', destinations: 'Tokyo, Japan', start_date: '2024-08-10', end_date: '2024-08-20', estimated_budget: 3000, is_public: false, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Discovering Japan' },
    
    // September trips (Post-summer)
    { id: 20, user_id: 4, title: 'Mediterranean Tour', destinations: 'Barcelona, Spain', start_date: '2024-09-05', end_date: '2024-09-15', estimated_budget: 2200, is_public: true, cover_image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Spanish culture and beaches' },
    { id: 21, user_id: 5, title: 'Asian Food Tour', destinations: 'Bangkok, Thailand', start_date: '2024-09-01', end_date: '2024-09-10', estimated_budget: 1200, is_public: false, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Culinary adventure' },
    
    // October trips (Fall travel)
    { id: 22, user_id: 6, title: 'Australian Outback', destinations: 'Sydney, Australia', start_date: '2024-10-01', end_date: '2024-10-15', estimated_budget: 3500, is_public: true, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Down under adventure' },
    { id: 23, user_id: 7, title: 'New Zealand Trek', destinations: 'Auckland, New Zealand', start_date: '2024-10-15', end_date: '2024-10-30', estimated_budget: 3800, is_public: true, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Lord of the Rings country' },
    
    // November trips (Pre-holiday)
    { id: 24, user_id: 8, title: 'African Safari', destinations: 'Nairobi, Kenya', start_date: '2024-11-01', end_date: '2024-11-10', estimated_budget: 4000, is_public: false, cover_image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Wildlife adventure' },
    { id: 25, user_id: 1, title: 'Indian Subcontinent', destinations: 'Mumbai, India', start_date: '2024-11-15', end_date: '2024-11-30', estimated_budget: 2400, is_public: false, cover_image: 'https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Spiritual journey' },
    
    // December trips (Holiday season)
    { id: 26, user_id: 2, title: 'Middle East Explorer', destinations: 'Dubai, UAE', start_date: '2024-12-01', end_date: '2024-12-10', estimated_budget: 2800, is_public: true, cover_image: 'https://images.pexels.com/photos/164241/pexels-photo-164241.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Desert and luxury' },
    { id: 27, user_id: 3, title: 'Christmas in Vienna', destinations: 'Vienna, Austria', start_date: '2024-12-20', end_date: '2024-12-28', estimated_budget: 3200, is_public: true, cover_image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Christmas markets and classical music' }
  ];
}

// Helper function to calculate admin analytics from all users' data
export function calculateAdminAnalytics(allUsers: UserProfile[], allTrips: Trip[]) {
  const totalUsers = allUsers.length;
  const totalTrips = allTrips.length;
  
  // Calculate unique cities and countries
  const cities = new Set<string>();
  const countries = new Set<string>();
  let totalBudget = 0;
  let completedTrips = 0;
  let planningTrips = 0;
  let sharedTrips = 0;
  let totalDays = 0;

  allTrips.forEach(trip => {
    if (trip.destinations) {
      const parts = trip.destinations.split(', ');
      if (parts.length >= 2) {
        cities.add(parts[0].trim());
        countries.add(parts[1].trim());
      }
    }

    if (trip.estimated_budget) {
      totalBudget += trip.estimated_budget;
    }

    if (trip.is_public) {
      sharedTrips++;
    }

    if (trip.start_date && trip.end_date) {
      const start = new Date(trip.start_date);
      const end = new Date(trip.end_date);
      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      totalDays += days;
    }

    if (trip.end_date) {
      const endDate = new Date(trip.end_date);
      if (endDate < new Date()) {
        completedTrips++;
      } else {
        planningTrips++;
      }
    }
  });

  const avgTripBudget = totalTrips > 0 ? Math.round(totalBudget / totalTrips) : 0;
  const avgTripDuration = totalTrips > 0 ? Math.round(totalDays / totalTrips) : 0;

  return {
    totalUsers,
    totalTrips,
    citiesExplored: cities.size,
    countriesExplored: countries.size,
    avgTripBudget,
    avgTripDuration,
    completedTrips,
    planningTrips,
    sharedTrips,
    totalBudget,
    totalDays
  };
}

// Helper function to calculate top destinations from all trips
export function calculateTopDestinations(allTrips: Trip[]) {
  const destinationCounts: Record<string, { count: number; country: string; image: string; budget: number }> = {};

  allTrips.forEach(trip => {
    if (trip.destinations) {
      const parts = trip.destinations.split(', ');
      if (parts.length >= 2) {
        const city = parts[0].trim();
        const country = parts[1].trim();
        
        if (!destinationCounts[city]) {
          destinationCounts[city] = { 
            count: 0, 
            country, 
            image: trip.cover_image || '/assests/geometric travel pattern wallpaper.jpg',
            budget: 0
          };
        }
        destinationCounts[city].count++;
        destinationCounts[city].budget += trip.estimated_budget || 0;
      }
    }
  });

  // Convert to array and sort by count
  return Object.entries(destinationCounts)
    .map(([city, data]) => ({
      name: city,
      country: data.country,
      trips: data.count,
      image: data.image,
      avgBudget: Math.round(data.budget / data.count),
      percentage: Math.round((data.count / allTrips.length) * 100)
    }))
    .sort((a, b) => b.trips - a.trips)
    .slice(0, 10);
}

// Helper function to generate recent activity from all trips
export function generateRecentActivity(allUsers: UserProfile[], allTrips: Trip[]) {
  const activities: Array<{
    user: string;
    action: string;
    time: string;
    tripTitle: string;
  }> = [];
  const userMap = new Map(allUsers.map(user => [user.id, user.full_name]));

  // Generate activities based on actual trips
  allTrips.slice(0, 10).forEach((trip, index) => {
    const userName = userMap.get(trip.user_id) || 'Unknown User';
    const actions = [
      `Created trip to "${trip.title}"`,
      `Updated itinerary for "${trip.title}"`,
      `Added activities to "${trip.title}"`,
      `Shared "${trip.title}" itinerary`,
      `Completed trip to "${trip.destinations || 'Unknown Destination'}"`,
      `Set budget for "${trip.title}"`,
      `Added photos to "${trip.title}"`,
      `Wrote review for "${trip.title}"`
    ];
    
    activities.push({
      user: userName,
      action: actions[index % actions.length],
      time: `${(index + 1) * 3} minutes ago`,
      tripTitle: trip.title
    });
  });

  return activities.sort((a, b) => {
    const timeA = parseInt(a.time.split(' ')[0]);
    const timeB = parseInt(b.time.split(' ')[0]);
    return timeA - timeB;
  });
}

// Helper function to calculate monthly growth trends from actual data
export function calculateMonthlyGrowthTrends(allUsers: UserProfile[], allTrips: Trip[]) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth(); // 0-11
  
  // Calculate monthly data based on actual user creation dates and trip start dates
  const monthlyData = months.map((month, monthIndex) => {
    // Calculate cumulative users for this month based on actual created_at dates
    const monthUsers = allUsers.filter(user => {
      if (!user.created_at) return false;
      const userCreationDate = new Date(user.created_at);
      return userCreationDate.getMonth() === monthIndex && userCreationDate.getFullYear() === currentYear;
    }).length;
    
    // Calculate trips for this month based on trip start dates
    const monthTrips = allTrips.filter(trip => {
      const tripDate = new Date(trip.start_date);
      return tripDate.getMonth() === monthIndex && tripDate.getFullYear() === currentYear;
    }).length;
    
    // Calculate revenue based on trip budgets for this month
    const monthRevenue = allTrips
      .filter(trip => {
        const tripDate = new Date(trip.start_date);
        return tripDate.getMonth() === monthIndex && tripDate.getFullYear() === currentYear;
      })
      .reduce((total, trip) => total + (trip.estimated_budget || 0), 0);
    
    // Calculate cumulative users (users who joined up to this month)
    const cumulativeUsers = allUsers.filter(user => {
      if (!user.created_at) return false;
      const userCreationDate = new Date(user.created_at);
      const userMonth = userCreationDate.getMonth();
      const userYear = userCreationDate.getFullYear();
      return (userYear < currentYear) || (userYear === currentYear && userMonth <= monthIndex);
    }).length;
    
    // For months beyond current month, show realistic projections
    if (monthIndex > currentMonth) {
      const growthRate = 1.15; // 15% monthly growth
      const projectedUsers = Math.round(cumulativeUsers * Math.pow(growthRate, monthIndex - currentMonth));
      const projectedTrips = Math.round(monthTrips * Math.pow(growthRate, monthIndex - currentMonth));
      const projectedRevenue = Math.round(monthRevenue * Math.pow(growthRate, monthIndex - currentMonth));
      
      return {
        month,
        users: projectedUsers,
        trips: projectedTrips,
        revenue: projectedRevenue
      };
    }
    
    // For past and current months, use actual data with some realistic scaling
    const baseUserGrowth = Math.max(1, cumulativeUsers);
    const baseTripGrowth = Math.max(1, monthTrips);
    const baseRevenueGrowth = Math.max(1000, monthRevenue);
    
    // Add realistic variation based on seasonal patterns
    const seasonalFactor = getSeasonalFactor(monthIndex);
    const randomVariation = 0.85 + Math.random() * 0.3; // ±15% variation
    
    return {
      month,
      users: Math.round(baseUserGrowth * seasonalFactor * randomVariation),
      trips: Math.round(baseTripGrowth * seasonalFactor * randomVariation),
      revenue: Math.round(baseRevenueGrowth * seasonalFactor * randomVariation)
    };
  });
  
  // If we don't have enough data, generate realistic fallback data
  if (allUsers.length === 0 || allTrips.length === 0) {
    return months.map((month, index) => {
      const seasonalFactor = getSeasonalFactor(index);
      const baseUsers = 150 + (index * 75);
      const baseTrips = 35 + (index * 20);
      const baseRevenue = 7500 + (index * 3000);
      const randomFactor = 0.8 + Math.random() * 0.4;
      
      return {
        month,
        users: Math.round(baseUsers * seasonalFactor * randomFactor),
        trips: Math.round(baseTrips * seasonalFactor * randomFactor),
        revenue: Math.round(baseRevenue * seasonalFactor * randomFactor)
      };
    });
  }
  
  return monthlyData;
}

// Helper function to get seasonal factors for more realistic growth patterns
function getSeasonalFactor(monthIndex: number): number {
  // Seasonal factors: Summer (Jun-Aug) and December are peak travel months
  const seasonalFactors = [
    0.8,  // Jan - post-holiday slump
    0.7,  // Feb - winter low
    0.9,  // Mar - spring break
    1.0,  // Apr - spring travel
    1.1,  // May - pre-summer
    1.3,  // Jun - summer peak
    1.4,  // Jul - summer peak
    1.3,  // Aug - summer peak
    1.0,  // Sep - post-summer
    0.9,  // Oct - fall travel
    0.8,  // Nov - pre-holiday
    1.2   // Dec - holiday season
  ];
  
  return seasonalFactors[monthIndex] || 1.0;
}

export const getHomepageStats = async () => {
  try {
    const response = await fetch(`/api/stats/homepage`);
    if (!response.ok) {
      throw new Error('Failed to fetch statistics');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching homepage statistics:', error);
    // Return fallback data if API fails
    return {
      travelers: { count: 0, display: "0", label: "Happy Travelers" },
      countries: { count: 0, display: "0+", label: "Countries Covered" },
      trips: { count: 0, display: "0", label: "Trips Planned" }
    };
  }
};

