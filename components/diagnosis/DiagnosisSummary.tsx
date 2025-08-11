"use client";

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { diagnose, getSymptoms } from '@/lib/diagnosisEngine';
import { AlertTriangle, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { PetInfo, Symptom, DiagnosisResult } from '@/lib/types';

interface DiagnosisSummaryProps {
  petInfo: PetInfo;
  selectedSymptoms: number[];
  onBack: () => void;
  onSubmit: () => void;
}

export default function DiagnosisSummary({
  petInfo,
  selectedSymptoms,
  onBack,
  onSubmit,
}: DiagnosisSummaryProps) {
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSymptomObjects, setSelectedSymptomObjects] = useState<Symptom[]>([]);

  // Fetch symptoms and diagnosis on component mount
  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch symptoms and perform diagnosis
        const [allSymptoms, diagnosisResult] = await Promise.all([
          getSymptoms(),
          diagnose(petInfo, selectedSymptoms)
        ]);

        if (!mounted) return;

        // Filter selected symptoms
        const selected = allSymptoms.filter(symptom => 
          selectedSymptoms.includes(symptom.id)
        );

        setSelectedSymptomObjects(selected);
        setDiagnosisResult(diagnosisResult);
      } catch (err) {
        if (!mounted) return;
        console.error('Error in DiagnosisSummary:', err);
        setError(err instanceof Error ? err.message : 'An error occurred while processing the diagnosis');
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      mounted = false;
    };
  }, [petInfo, selectedSymptoms]);

  // Group the selected symptoms by category
  const groupedSymptoms = useMemo(() => {
    const grouped: Record<string, Symptom[]> = {};
    
    selectedSymptomObjects.forEach(symptom => {
      if (!grouped[symptom.category]) {
        grouped[symptom.category] = [];
      }
      grouped[symptom.category].push(symptom);
    });
    
    return grouped;
  }, [selectedSymptomObjects]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Processing diagnosis...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <AlertTriangle className="h-8 w-8 text-destructive" />
        <div className="text-center">
          <h3 className="font-medium text-destructive">Error</h3>
          <p className="text-sm text-muted-foreground mt-1">{error}</p>
        </div>
        <Button onClick={onBack} variant="outline" className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  if (!diagnosisResult) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <AlertTriangle className="h-8 w-8 text-warning" />
        <div className="text-center">
          <h3 className="font-medium">No Diagnosis Available</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Unable to generate a diagnosis. Please try again.
          </p>
        </div>
        <Button onClick={onBack} variant="outline" className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-medium">Review Information</h3>
        <p className="text-sm text-muted-foreground">
          Please review the information below before submitting your diagnosis request.
        </p>
      </div>
      
      {/* Pet Information Summary */}
      <Card>
        <CardContent className="pt-6">
          <h4 className="font-medium mb-2">Pet Information</h4>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <div className="text-muted-foreground">Pet Name:</div>
            <div>{petInfo.name || 'Not provided'}</div>
            
            <div className="text-muted-foreground">Type:</div>
            <div className="capitalize">{petInfo.type}</div>
            
            {petInfo.breed && (
              <>
                <div className="text-muted-foreground">Breed:</div>
                <div>{petInfo.breed}</div>
              </>
            )}
            
            {petInfo.age !== undefined && (
              <>
                <div className="text-muted-foreground">Age:</div>
                <div>{petInfo.age} years</div>
              </>
            )}
            
            {petInfo.weight !== undefined && (
              <>
                <div className="text-muted-foreground">Weight:</div>
                <div>{petInfo.weight} lbs</div>
              </>
            )}
            
            {petInfo.sex && (
              <>
                <div className="text-muted-foreground">Sex:</div>
                <div className="capitalize">{petInfo.sex}</div>
              </>
            )}
            
            {petInfo.neutered !== undefined && (
              <>
                <div className="text-muted-foreground">Neutered/Spayed:</div>
                <div>{petInfo.neutered ? 'Yes' : 'No'}</div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Selected Symptoms Summary */}
      <Card>
        <CardContent className="pt-6">
          <h4 className="font-medium mb-2">Selected Symptoms</h4>
          <ScrollArea className="h-[200px] rounded-md">
            {Object.entries(groupedSymptoms).map(([category, categorySymptoms], index) => (
              <div key={category} className="mb-4">
                <h5 className="text-sm font-medium mb-2">{category}</h5>
                <ul className="space-y-1">
                  {categorySymptoms.map(symptom => (
                    <li key={symptom.id} className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                      <span>{symptom.name} - <span className="text-muted-foreground">{symptom.description}</span></span>
                    </li>
                  ))}
                </ul>
                {index < Object.entries(groupedSymptoms).length - 1 && (
                  <Separator className="my-3" />
                )}
              </div>
            ))}
          </ScrollArea>
        </CardContent>
      </Card>
      
      {/* Preliminary Assessment Notice */}
      <Card className={`border ${diagnosisResult.emergencyStatus ? 'border-destructive' : 'border-primary'}`}>
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            {diagnosisResult.emergencyStatus ? (
              <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
            )}
            <div>
              <h4 className={`font-medium ${diagnosisResult.emergencyStatus ? 'text-destructive' : ''}`}>
                {diagnosisResult.emergencyStatus 
                  ? 'Potential Emergency Detected' 
                  : 'Ready for Diagnosis'}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {diagnosisResult.emergencyStatus 
                  ? 'Based on the symptoms provided, this could be an emergency situation requiring immediate veterinary attention.'
                  : 'Your information has been reviewed and is ready to be processed for a detailed diagnosis.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          type="button" 
          className="flex items-center gap-2"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Symptoms
        </Button>
        <Button onClick={onSubmit} type="submit">
          Get Diagnosis
        </Button>
      </div>
    </div>
  );
}