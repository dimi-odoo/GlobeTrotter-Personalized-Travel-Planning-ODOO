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