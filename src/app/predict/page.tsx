"use client";

import { useState } from 'react';
import { PredictionForm } from '@/components/predict/prediction-form';
import { PredictionResult } from '@/components/predict/prediction-result';
import type { Prediction, PredictionInput } from '@/lib/types';
import { useAuth } from '@/components/auth/auth-provider';

export default function PredictPage() {
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [formInput, setFormInput] = useState<PredictionInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { userData } = useAuth();

  const handleNewPrediction = () => {
    setPrediction(null);
    setFormInput(null);
  };
  
  if (!userData) {
      return <div className="text-center text-muted-foreground">Loading user data...</div>
  }

  return (
    <div className="container mx-auto max-w-4xl">
      {prediction ? (
        <PredictionResult prediction={prediction} onNewPrediction={handleNewPrediction} />
      ) : (
        <PredictionForm
          setPrediction={setPrediction}
          setFormInput={setFormInput}
          setIsLoading={setIsLoading}
          isLoading={isLoading}
          userProfile={userData}
        />
      )}
    </div>
  );
}
