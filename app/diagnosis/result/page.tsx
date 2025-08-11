"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { PetInfo, diagnose } from '@/lib/diagnosisEngine';
import { DiagnosisResult } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { AlertTriangle, Check, Printer, Save, Share2 } from 'lucide-react';

export default function DiagnosisResultPage() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  // Get query parameters
  const symptomIds = searchParams.get('symptoms')?.split(',').map(Number) || [];
  const petType = searchParams.get('petType') || 'dog';
  
  // Create pet info from query params
  const petInfo: PetInfo = {
    species: petType as 'dog' | 'cat' | 'other',
    type: petType,
  };
  
  // State for diagnosis
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);

  // Fetch diagnosis result
  useEffect(() => {
    const fetchDiagnosis = async () => {
      try {
        const result = await diagnose(petInfo, symptomIds);
        setDiagnosisResult(result);
      } catch (error) {
        console.error('Error getting diagnosis:', error);
        toast({
          title: "Error",
          description: "Failed to get diagnosis. Please try again.",
          variant: "destructive",
        });
      }
    };

    fetchDiagnosis();
  }, [petInfo, symptomIds, toast]);
  
  // Function to save diagnosis (in a real app, this would save to the database)
  const saveDiagnosis = () => {
    toast({
      title: "Diagnosis Saved",
      description: "Your diagnosis has been saved to your account.",
    });
  };
  
  // Function to share diagnosis
  const shareDiagnosis = () => {
    toast({
      title: "Share Link Generated",
      description: "A shareable link has been copied to your clipboard.",
    });
  };
  
  // Function to print diagnosis
  const printDiagnosis = () => {
    window.print();
  };

  return (
    <div className="container py-10">
      <div className="max-w-4xl mx-auto">
        {/* Loading state */}
        {!diagnosisResult && (
          <Card>
            <CardContent className="py-6">
              <p className="text-center text-muted-foreground">Loading diagnosis results...</p>
            </CardContent>
          </Card>
        )}

        {diagnosisResult && (
          <>
            {/* Emergency Alert */}
            {diagnosisResult.emergencyStatus && (
              <Card className="mb-6 border-destructive bg-destructive/10">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-10 w-10 text-destructive" />
                    <div>
                      <h2 className="text-xl font-bold text-destructive">Emergency Care Recommended</h2>
                      <p className="text-muted-foreground">
                        Based on the symptoms provided, your pet may need immediate veterinary attention.
                        Please contact your vet or an emergency animal hospital right away.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Diagnosis Results Card */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl">Diagnosis Results</CardTitle>
                    <CardDescription>
                      Based on the symptoms you provided for your {petType}
                    </CardDescription>
                  </div>
                  <div className="print:hidden flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={printDiagnosis}>
                      <Printer className="h-4 w-4 mr-2" />
                      Print
                    </Button>
                    <Button variant="outline" size="sm" onClick={shareDiagnosis}>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" onClick={saveDiagnosis}>
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Potential Conditions */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Potential Conditions</h3>
                  
                  {diagnosisResult.conditions.length > 0 ? (
                    <div className="space-y-6">
                      {diagnosisResult.conditions.map((condition) => (
                        <div key={condition.id} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <h4 className="font-medium">{condition.name}</h4>
                            <Badge 
                              variant={condition.severity === 'emergency' ? 'destructive' : 'outline'}
                              className="capitalize"
                            >
                              {condition.severity} Severity
                            </Badge>
                          </div>
                          
                          <Progress value={condition.confidence} className="h-2" />
                          
                          <div className="flex justify-between text-sm">
                            <span>Confidence</span>
                            <span className="font-medium">{condition.confidence}%</span>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mt-1">
                            {condition.description}
                          </p>
                          
                          <div className="bg-muted p-3 rounded-md mt-2">
                            <p className="text-sm font-medium">Recommended Action:</p>
                            <p className="text-sm">{condition.recommendedAction}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      No specific conditions identified. This could be due to limited symptoms or symptoms
                      that are common across many conditions.
                    </p>
                  )}
                </div>
                
                <Separator />
                
                {/* Vet Recommendation */}
                <div>
                  <h3 className="text-lg font-medium mb-3">Veterinary Recommendation</h3>
                  
                  <div className={`p-4 rounded-md ${
                    diagnosisResult.vetRecommendation 
                      ? 'bg-amber-100 dark:bg-amber-950/50' 
                      : 'bg-green-100 dark:bg-green-950/50'
                  }`}>
                    <div className="flex items-start gap-3">
                      {diagnosisResult.vetRecommendation ? (
                        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Check className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      )}
                      <div>
                        <p className="font-medium">
                          {diagnosisResult.vetRecommendation 
                            ? 'Veterinary visit recommended' 
                            : 'Home monitoring may be sufficient'}
                        </p>
                        <p className="text-sm mt-1">
                          {diagnosisResult.vetRecommendation 
                            ? 'Based on the symptoms and potential conditions, we recommend consulting with a veterinarian.' 
                            : 'Based on the symptoms provided, this may not require immediate veterinary attention, but continue to monitor your pet closely.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                {/* General Advice */}
                <div>
                  <h3 className="text-lg font-medium mb-3">General Advice</h3>
                  <p className="text-muted-foreground">{diagnosisResult.generalAdvice}</p>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}