"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PetInfoForm from '@/components/diagnosis/PetInfoForm';
import SymptomSelector from '@/components/diagnosis/SymptomSelector';
import DiagnosisSummary from '@/components/diagnosis/DiagnosisSummary';
import { PetInfo } from '@/lib/diagnosisEngine';
import { PawPrint as Paw, Stethoscope, CheckCircle } from 'lucide-react';

export default function DiagnosisPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('pet-info');
  const [petInfo, setPetInfo] = useState<PetInfo>({ type: 'dog' });
  const [selectedSymptoms, setSelectedSymptoms] = useState<number[]>([]);
  
  const handlePetInfoSubmit = (data: PetInfo) => {
    setPetInfo(data);
    setActiveTab('symptoms');
  };
  
  const handleSymptomsSubmit = (symptomIds: number[]) => {
    setSelectedSymptoms(symptomIds);
    setActiveTab('summary');
  };
  
  const handleDiagnosisSubmit = () => {
    // In a real app, we would save this diagnosis to the database here
    router.push(`/diagnosis/result?symptoms=${selectedSymptoms.join(',')}&petType=${petInfo.type}`);
  };
  
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold tracking-tight mb-6 text-center">Pet Health Diagnosis</h1>
      
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>New Diagnosis</CardTitle>
          <CardDescription>
            Follow the steps below to receive a preliminary assessment of your pet's health based on symptoms.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="pet-info" className="flex items-center gap-2">
                <Paw className="h-4 w-4" />
                <span>Pet Information</span>
              </TabsTrigger>
              <TabsTrigger value="symptoms" disabled={!petInfo.type} className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                <span>Symptoms</span>
              </TabsTrigger>
              <TabsTrigger value="summary" disabled={selectedSymptoms.length === 0} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                <span>Summary</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="pet-info" className="space-y-4">
              <PetInfoForm onSubmit={handlePetInfoSubmit} initialData={petInfo} />
            </TabsContent>
            
            <TabsContent value="symptoms">
              <SymptomSelector 
                onSubmit={handleSymptomsSubmit} 
                initialSelected={selectedSymptoms} 
                petType={petInfo.type}
              />
            </TabsContent>
            
            <TabsContent value="summary">
              <DiagnosisSummary 
                petInfo={petInfo} 
                selectedSymptoms={selectedSymptoms} 
                onSubmit={handleDiagnosisSubmit}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}