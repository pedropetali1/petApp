export interface Symptom {
  id: number;
  name: string;
  description: string;
  category: string;
  severity?: 'mild' | 'moderate' | 'severe';
  created_at?: string;
}

export interface Condition {
  id: number;
  name: string;
  description: string;
  symptom_ids: number[];
  is_emergency: boolean;
  treatment?: string;
  created_at?: string;
  matchPercentage: number;
  confidence?: number;
  severity?: 'low' | 'medium' | 'high' | 'emergency';
  recommendedAction?: string;
}

export interface PetInfo {
  name?: string;
  species: 'dog' | 'cat' | 'other';
  type: string;
  age?: number;
  breed?: string;
  weight?: number;
  sex?: 'male' | 'female';
  neutered?: boolean;
}

export interface DiagnosisResult {
  conditions: Condition[];
  emergencyStatus: boolean;
  vetRecommendation: boolean;
  generalAdvice: string;
  recommendations: string[];
}