'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { explainPrediction } from '@/ai/flows/prediction-explanation-flow';
import type { Prediction, PredictionInput } from '@/lib/types';
import { auth as firebaseClientAuth } from '@/lib/firebase';
import { headers } from 'next/headers';
import { adminAuth } from '@/lib/firebase-admin';

const predictionInputSchema = z.object({
  cropType: z.string(),
  landArea: z.number(),
  rainfall: z.number(),
  temperature: z.number(),
  humidity: z.number(),
  state: z.string(),
  district: z.string(),
  soilType: z.string(),
});

// Helper to get user ID from the auth token in headers
async function getUserId(): Promise<string | null> {
  const authHeader = headers().get('Authorization');
  if (!authHeader) return null;
  const token = authHeader.split('Bearer ')[1];
  if (!token) return null;
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    return decodedToken.uid;
  } catch (error) {
    console.error("Error verifying auth token:", error);
    return null;
  }
}

export async function predictAction(
  input: PredictionInput
): Promise<{ type: 'success'; data: Prediction } | { type: 'error'; message: string }> {

  const validatedInput = predictionInputSchema.safeParse(input);
  if (!validatedInput.success) {
    return { type: 'error', message: 'Invalid input data.' };
  }

  const userId = await getUserId();
  if (!userId) {
    return { type: 'error', message: 'Authentication required.' };
  }

  try {
    // Mock the ML model's response
    const predictedYield = Math.random() * 10 + 5; // e.g., 5-15 tons/ha
    const predictedPrice = Math.random() * 200 + 300; // e.g., $300-500 per ton
    const confidenceScore = Math.random() * 15 + 80; // e.g., 80-95%

    // Get explanation from Genkit AI flow
    const explanationResult = await explainPrediction({
      ...validatedInput.data,
      predictedYield,
      predictedPrice,
    });
    
    const explanation = explanationResult.explanation;

    // Prepare data for Firestore
    const predictionData: Omit<Prediction, 'id' | 'createdAt'> & { createdAt: FieldValue } = {
      userId,
      cropType: validatedInput.data.cropType,
      inputFeatures: validatedInput.data,
      predictedYield,
      predictedPrice,
      confidenceScore,
      explanation,
      createdAt: FieldValue.serverTimestamp(),
    };

    // Save to Firestore
    const docRef = await adminDb.collection('predictions').add(predictionData);

    const result: Prediction = {
        id: docRef.id,
        ...predictionData,
        createdAt: new Date() as any, // Approximate timestamp for client
    };

    return { type: 'success', data: result };
  } catch (error: any) {
    console.error('Prediction Action Error:', error);
    return { type: 'error', message: error.message || 'An unexpected error occurred during prediction.' };
  }
}
