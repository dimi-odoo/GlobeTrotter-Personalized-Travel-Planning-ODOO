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
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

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
  return apiFetch<UserProfile>('/auth/profile');
}

export async function updateUserProfile(data: UpdateProfileData): Promise<UserProfile> {
  const formData = new FormData();
  
  // Add all non-file fields
  Object.entries(data).forEach(([key, value]) => {
    if (key !== 'avatar' && value !== undefined) {
      formData.append(key, String(value));
    }
  });
  
  // Add avatar file if provided
  if (data.avatar) {
    formData.append('avatar', data.avatar);
  }
  
  return apiFetch<UserProfile>('/auth/profile', {
    method: 'PUT',
    body: formData,
    isFormData: true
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
  return apiFetch<Itinerary[]>(`/itineraries/trip/${tripId}`);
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