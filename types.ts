export interface InternetPlan {
  id: string;
  name: string;
  speed: string;
  price: number;
  description: string;
  features: string[];
  bestFor: string;
}

export interface RegistrationFormData {
  fullName: string;
  nik: string; // ID Card Number
  email: string;
  phone: string;
  address: string;
  city: string;
  planId: string;
  latitude?: number;
  longitude?: number;
}

export enum AppView {
  LANDING = 'LANDING',
  FORM = 'FORM',
  SUCCESS = 'SUCCESS'
}

export interface AIRecommendationResult {
  recommendedPlanId: string;
  reasoning: string;
}