import { NextResponse } from 'next/server';
import { diagnose } from '@/lib/diagnosisEngine';

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    const { petInfo, symptoms } = body;
    
    // Validate the request
    if (!petInfo || !symptoms || !Array.isArray(symptoms)) {
      return NextResponse.json(
        { error: 'Invalid request. petInfo and symptoms array are required.' },
        { status: 400 }
      );
    }
    
    // Generate the diagnosis
    const diagnosisResult = diagnose(petInfo, symptoms);
    
    // Return the diagnosis result
    return NextResponse.json({ result: diagnosisResult });
  } catch (error) {
    console.error('Diagnosis API error:', error);
    return NextResponse.json(
      { error: 'An error occurred processing the diagnosis.' },
      { status: 500 }
    );
  }
}