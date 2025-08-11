"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Cat, Dog, CalendarDays, Search, Filter, Trash2, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Mock data for diagnosis history
const mockDiagnosisHistory = [
  {
    id: 1,
    petName: 'Max',
    petType: 'dog',
    date: '2023-06-15T10:30:00Z',
    topCondition: 'Ear Infection',
    severity: 'medium',
    symptoms: ['Head shaking', 'Ear scratching', 'Ear odor'],
    saved: true,
  },
  {
    id: 2,
    petName: 'Luna',
    petType: 'cat',
    date: '2023-06-10T14:45:00Z',
    topCondition: 'Urinary Tract Infection',
    severity: 'medium',
    symptoms: ['Frequent urination', 'Straining to urinate', 'Blood in urine'],
    saved: true,
  },
  {
    id: 3,
    petName: 'Buddy',
    petType: 'dog',
    date: '2023-05-28T09:15:00Z',
    topCondition: 'Gastroenteritis',
    severity: 'low',
    symptoms: ['Vomiting', 'Diarrhea', 'Loss of appetite'],
    saved: true,
  },
  {
    id: 4,
    petName: 'Max',
    petType: 'dog',
    date: '2023-05-20T16:30:00Z',
    topCondition: 'Flea Allergy Dermatitis',
    severity: 'medium',
    symptoms: ['Excessive scratching', 'Red skin', 'Hair loss'],
    saved: true,
  },
];

// Helper function to format date
function formatDate(dateString: string) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).format(date);
}

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [petTypeFilter, setPetTypeFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('all');
  
  // Filter history based on search query and filters
  const filteredHistory = mockDiagnosisHistory.filter(item => {
    // Filter by search query
    const matchesSearch = 
      searchQuery === '' || 
      item.petName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.topCondition.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by pet type
    const matchesPetType = petTypeFilter === 'all' || item.petType === petTypeFilter;
    
    // Filter by tab
    const matchesTab = activeTab === 'all' || 
                     (activeTab === 'saved' && item.saved);
    
    return matchesSearch && matchesPetType && matchesTab;
  });
  
  return (
    <div className="container py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Diagnosis History</h1>
            <p className="text-muted-foreground">
              View and manage your past pet diagnoses
            </p>
          </div>
          <Button asChild className="mt-4 md:mt-0">
            <Link href="/diagnosis">
              New Diagnosis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by pet name or condition..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Select 
                  value={petTypeFilter} 
                  onValueChange={setPetTypeFilter}
                >
                  <SelectTrigger className="w-[160px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Filter by pet" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Pets</SelectItem>
                    <SelectItem value="dog">Dogs</SelectItem>
                    <SelectItem value="cat">Cats</SelectItem>
                    <SelectItem value="bird">Birds</SelectItem>
                    <SelectItem value="small_mammal">Small Mammals</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Tabs defaultValue="all" className="w-full" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="all">All Diagnoses</TabsTrigger>
                <TabsTrigger value="saved">Saved Only</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          
          <CardContent>
            {filteredHistory.length > 0 ? (
              <div className="space-y-4">
                {filteredHistory.map((diagnosis) => (
                  <div 
                    key={diagnosis.id} 
                    className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start gap-3 mb-3 md:mb-0">
                      {diagnosis.petType === 'dog' ? (
                        <Dog className="h-10 w-10 p-2 rounded-full bg-primary/10 text-primary" />
                      ) : (
                        <Cat className="h-10 w-10 p-2 rounded-full bg-primary/10 text-primary" />
                      )}
                      
                      <div>
                        <h3 className="font-medium">{diagnosis.petName}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CalendarDays className="h-3 w-3" />
                          <span>{formatDate(diagnosis.date)}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-2">
                          <Badge 
                            variant={
                              diagnosis.severity === 'high' || diagnosis.severity === 'emergency'
                                ? 'destructive'
                                : diagnosis.severity === 'medium'
                                ? 'outline'
                                : 'secondary'
                            }
                            className="capitalize"
                          >
                            {diagnosis.severity}
                          </Badge>
                          <span className="font-medium">{diagnosis.topCondition}</span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mt-2">
                          {diagnosis.symptoms.map((symptom, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {symptom}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <Button variant="outline" size="sm" className="w-full md:w-auto">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="destructive" size="sm" className="w-full md:w-auto">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No diagnosis history found.</p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/diagnosis">Start Your First Diagnosis</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}