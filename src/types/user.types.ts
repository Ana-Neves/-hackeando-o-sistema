export interface Capital {
  id: string;
  name: string;
}

export interface UserCapital {
  id: string;
  capitalType: Capital;
  level: number;
  currentPoints: number;
}

export interface StudentProfile {
  id?: string;
  age?: number;
  city?: string;
  state?: string;
  educationLevel?: string;
  schoolType?: string;
  interests?: string[];
  goals?: string[];
  challenges?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
  location?: string;
  profile?: StudentProfile;
  capitals?: UserCapital[];
  createdAt: string;
}

export interface OnboardingRequest {
  age: number;
  state: string;
  city: string;
  educationLevel: string;
  schoolType: string;
  interests: string[];
  goals: string[];
  challenges: string[];
}
