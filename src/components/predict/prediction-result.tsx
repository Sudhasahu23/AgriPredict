'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Prediction } from '@/lib/types';
import { BarChart, DollarSign, LineChart, TrendingUp, Sparkles, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface PredictionResultProps {
  prediction: Prediction;
  onNewPrediction: () => void;
}

export function PredictionResult({ prediction, onNewPrediction }: PredictionResultProps) {
  const { inputFeatures, predictedPrice, predictedYield, confidenceScore, explanation, cropType } = prediction;
  const estimatedProfit = predictedYield * predictedPrice * inputFeatures.landArea;

  const formatNumber = (num: number) => num.toLocaleString('en-US', { maximumFractionDigits: 2 });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Prediction for {cropType}</CardTitle>
          <CardDescription>Based on your provided data, here is the analysis:</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col items-center justify-center p-4 bg-muted/50 rounded-lg">
              <BarChart className="h-8 w-8 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Predicted Yield</p>
              <p className="text-2xl font-bold">{formatNumber(predictedYield)}</p>
              <p className="text-sm text-muted-foreground">tons/hectare</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-muted/50 rounded-lg">
              <LineChart className="h-8 w-8 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Market Price</p>
              <p className="text-2xl font-bold">${formatNumber(predictedPrice)}</p>
              <p className="text-sm text-muted-foreground">per ton</p>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-accent/20 rounded-lg border border-accent">
              <DollarSign className="h-8 w-8 text-accent-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Estimated Profit</p>
              <p className="text-2xl font-bold text-accent-foreground">${formatNumber(estimatedProfit)}</p>
              <p className="text-sm text-muted-foreground">from {inputFeatures.landArea} ha</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2">
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Confidence Score:</span>
            <Badge variant="secondary" className="text-base">{confidenceScore.toFixed(2)}%</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-xl">
            <Sparkles className="h-5 w-5 text-primary" />
            AI-Powered Explanation
          </CardTitle>
          <CardDescription>An analysis of the factors influencing your prediction.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none text-foreground/90 whitespace-pre-wrap">
            {explanation}
          </div>
        </CardContent>
      </Card>
      
      <div className="text-center">
          <Button onClick={onNewPrediction} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Start New Prediction
          </Button>
      </div>
    </div>
  );
}
