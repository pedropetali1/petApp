"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getSymptoms } from '@/lib/diagnosisEngine';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Symptom } from '@/lib/types';

interface SymptomSelectorProps {
  initialSelected: number[];
  petType: string;
  onSubmit: (symptomIds: number[]) => void;
}

export default function SymptomSelector({ 
  initialSelected, 
  petType, 
  onSubmit 
}: SymptomSelectorProps) {
  const [selectedSymptoms, setSelectedSymptoms] = useState<number[]>(initialSelected);
  const [searchQuery, setSearchQuery] = useState('');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [filteredSymptoms, setFilteredSymptoms] = useState<Symptom[]>([]);
  
  // Fetch symptoms on component mount
  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        const fetchedSymptoms = await getSymptoms();
        setSymptoms(fetchedSymptoms);
        setFilteredSymptoms(fetchedSymptoms);
        
        // Initialize categories
        const allCategories: Record<string, boolean> = {};
        fetchedSymptoms.forEach((symptom: Symptom) => {
          if (symptom.category) {
            allCategories[symptom.category] = true;
          }
        });
        setOpenCategories(allCategories);
      } catch (error) {
        console.error('Error fetching symptoms:', error);
      }
    };
    
    fetchSymptoms();
  }, []);
  
  // Filter symptoms based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredSymptoms(symptoms);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    const filtered = symptoms.filter((symptom: Symptom) =>
      symptom.name.toLowerCase().includes(query) ||
      symptom.description.toLowerCase().includes(query)
    );
    
    setFilteredSymptoms(filtered);
  }, [searchQuery, symptoms]);
  
  // Toggle category open/closed
  const toggleCategory = (category: string) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };
  
  // Toggle symptom selection
  const toggleSymptom = (symptomId: number) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptomId)) {
        return prev.filter(id => id !== symptomId);
      } else {
        return [...prev, symptomId];
      }
    });
  };
  
  // Handle form submission
  const handleSubmit = () => {
    onSubmit(selectedSymptoms);
  };
  
  // Get filtered symptoms by category
  const getFilteredSymptomsByCategory = () => {
    const result: Record<string, Symptom[]> = {};
    
    filteredSymptoms.forEach((symptom: Symptom) => {
      if (!result[symptom.category]) {
        result[symptom.category] = [];
      }
      result[symptom.category].push(symptom);
    });
    
    return result;
  };
  
  const filteredByCategory = getFilteredSymptomsByCategory();
  
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Search className="h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search symptoms..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
      </div>
      
      <div className="text-sm text-muted-foreground mb-2">
        Select all symptoms your {petType} is experiencing:
      </div>
      
      <ScrollArea className="h-[400px] rounded-md border p-4">
        {Object.keys(filteredByCategory).length > 0 ? (
          Object.entries(filteredByCategory).map(([category, categorySymptoms]) => (
            <div key={category} className="mb-4">
              <Collapsible
                open={openCategories[category]}
                onOpenChange={() => toggleCategory(category)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">{category}</h3>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm">
                      {openCategories[category] ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                </div>
                
                <CollapsibleContent className="pt-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categorySymptoms.map((symptom: Symptom) => (
                      <div 
                        key={symptom.id} 
                        className="flex items-start space-x-2 p-2 rounded-md hover:bg-muted transition-colors"
                      >
                        <Checkbox
                          id={`symptom-${symptom.id}`}
                          checked={selectedSymptoms.includes(symptom.id)}
                          onCheckedChange={() => toggleSymptom(symptom.id)}
                        />
                        <div className="grid gap-1.5">
                          <Label
                            htmlFor={`symptom-${symptom.id}`}
                            className="font-medium cursor-pointer"
                          >
                            {symptom.name}
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            {symptom.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No symptoms found matching your search.
          </div>
        )}
      </ScrollArea>
      
      <div className="flex items-center justify-between">
        <div className="text-sm">
          {selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''} selected
        </div>
        <Button 
          onClick={handleSubmit}
          disabled={selectedSymptoms.length === 0}
        >
          Continue to Summary
        </Button>
      </div>
    </div>
  );
}