import { Symptom, Condition, DiagnosisResult } from './types';
export type { PetInfo } from './types';
import { supabase } from './supabaseClient';

// Function to fetch symptoms from the database
export async function getSymptoms(): Promise<Symptom[]> {
  try {
    const { data, error } = await supabase
      .from('symptoms')
      .select('*');
    
    if (error) {
      console.error('Error fetching symptoms:', error);
      throw new Error('Failed to fetch symptoms');
    }

    if (!data) {
      throw new Error('No symptoms found');
    }

    return data as Symptom[];
  } catch (error) {
    console.error('Error in getSymptoms:', error);
    throw new Error('Failed to fetch symptoms');
  }
}

// Function to fetch conditions from the database
export async function getConditions(): Promise<Condition[]> {
  try {
    const { data, error } = await supabase
      .from('conditions')
      .select('*');
    
    if (error) {
      console.error('Error fetching conditions:', error);
      throw new Error('Failed to fetch conditions');
    }

    if (!data) {
      throw new Error('No conditions found');
    }

    // Ensure all conditions have a valid symptom_ids array
    const validConditions = data.filter(condition => 
      Array.isArray(condition.symptom_ids) && condition.symptom_ids.length > 0
    );

    return validConditions as Condition[];
  } catch (error) {
    console.error('Error in getConditions:', error);
    throw new Error('Failed to fetch conditions');
  }
}

// Main diagnosis function
export async function diagnose(
  petInfo: PetInfo,
  symptomIds: number[]
): Promise<DiagnosisResult> {
  try {
    // Validate input
    if (!symptomIds || symptomIds.length === 0) {
      return {
        conditions: [],
        emergencyStatus: false,
        vetRecommendation: false,
        generalAdvice: "No symptoms were provided. Please select at least one symptom.",
        recommendations: ["Please select at least one symptom to get personalized recommendations"]
      };
    }
    
    // Fetch data
    const [conditions, symptoms] = await Promise.all([
      getConditions(),
      getSymptoms()
    ]);

    // Validate symptoms
    const validSymptoms = symptoms.filter(s => symptomIds.includes(s.id));
    if (validSymptoms.length === 0) {
      throw new Error('No valid symptoms found');
    }
    if (validSymptoms.length !== symptomIds.length) {
      throw new Error('Some of the provided symptom IDs are invalid');
    }

    // Process diagnosis
    const hasSevereSymptoms = validSymptoms.some(s => s.severity === 'severe');
    
    // Filter conditions that match any of the provided symptoms
    const diagnosedConditions = conditions.filter(condition => 
      Array.isArray(condition.symptom_ids) && 
      condition.symptom_ids.length > 0 &&
      condition.symptom_ids.some(id => symptomIds.includes(id))
    );

    const hasEmergency = diagnosedConditions.some(c => c.is_emergency);
    const needsVet = hasEmergency || hasSevereSymptoms || diagnosedConditions.length > 0;

    // Generate advice
    let generalAdvice = needsVet 
      ? "Please consult a veterinarian immediately." 
      : "Monitor your pet's condition and provide care as needed.";

    // Add species-specific advice
    if (petInfo.species === 'cat') {
      generalAdvice += " For cats, ensure they have a quiet, comfortable space to rest.";
    } else if (petInfo.species === 'dog') {
      generalAdvice += " For dogs, maintain their regular routine while monitoring their condition.";
    }

    // Generate recommendations based on conditions and symptoms
    const recommendations = [
      "Keep your pet hydrated and ensure fresh water is always available",
      ...diagnosedConditions.map(c => c.treatment || `Monitor ${c.name} symptoms`),
      needsVet ? "Schedule a veterinary appointment as soon as possible" : "Continue monitoring your pet's condition",
      hasEmergency ? "Seek emergency veterinary care immediately" : null,
      petInfo.species === 'cat' ? "Provide a quiet, stress-free environment" : null,
      petInfo.species === 'dog' ? "Maintain a consistent routine" : null
    ].filter(Boolean) as string[];

    return {
      conditions: diagnosedConditions.slice(0, 3).map(c => {
        const matchPercentage = Math.round((c.symptom_ids.filter(id => symptomIds.includes(id)).length / symptomIds.length) * 100);
        return {
          ...c,
          matchPercentage,
          confidence: matchPercentage,
          severity: c.is_emergency ? 'emergency' : matchPercentage > 75 ? 'high' : matchPercentage > 50 ? 'medium' : 'low',
          recommendedAction: c.is_emergency 
            ? 'Seek immediate veterinary care'
            : c.treatment || 'Monitor symptoms and consult with a veterinarian if condition worsens'
        };
      }),
      emergencyStatus: hasEmergency || hasSevereSymptoms,
      vetRecommendation: needsVet,
      generalAdvice,
      recommendations
    };
  } catch (error) {
    console.error('Error in diagnosis:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to complete diagnosis. Please try again.');
  }
}