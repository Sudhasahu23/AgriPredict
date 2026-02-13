import type { Timestamp } from 'firebase/firestore';

export type UserProfile = {
  uid: string;
  name: string;
  email: string;
  farmSize: number;
  state: string;
  district: string;
  soilType: string;
  createdAt: Timestamp;
};

export type PredictionInput = {
  cropType: string;
  landArea: number;
  rainfall: number;
  temperature: number;
  humidity: number;
  state: string;
  district: string;
  soilType: string;
};

export type Prediction = {
  id?: string;
  userId: string;
  cropType: string;
  inputFeatures: PredictionInput;
  predictedYield: number;
  predictedPrice: number;
  confidenceScore: number;
  explanation: string;
  createdAt: Timestamp;
};
