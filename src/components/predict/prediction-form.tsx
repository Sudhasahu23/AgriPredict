'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { predictAction } from '@/app/actions/predict';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Prediction, PredictionInput, UserProfile } from '@/lib/types';
import { Bot, Loader2 } from 'lucide-react';

const cropTypes = ["Wheat", "Rice", "Corn", "Sugarcane", "Cotton"];

const predictionFormSchema = z.object({
  cropType: z.string().min(1, 'Please select a crop type.'),
  landArea: z.coerce.number().min(0.1, 'Land area must be at least 0.1 hectares.'),
  rainfall: z.coerce.number().min(0, 'Rainfall must be a positive number.'),
  temperature: z.coerce.number(),
  humidity: z.coerce.number().min(0, 'Humidity must be between 0 and 100.').max(100),
});

type PredictionFormValues = z.infer<typeof predictionFormSchema>;

interface PredictionFormProps {
  setPrediction: (prediction: Prediction) => void;
  setFormInput: (input: PredictionInput) => void;
  setIsLoading: (loading: boolean) => void;
  isLoading: boolean;
  userProfile: UserProfile;
}

export function PredictionForm({ setPrediction, setFormInput, setIsLoading, isLoading, userProfile }: PredictionFormProps) {
  const { toast } = useToast();

  const form = useForm<PredictionFormValues>({
    resolver: zodResolver(predictionFormSchema),
    defaultValues: {
      cropType: '',
      landArea: userProfile.farmSize || 1,
      rainfall: 1000,
      temperature: 25,
      humidity: 60,
    },
  });

  async function onSubmit(values: PredictionFormValues) {
    setIsLoading(true);

    const fullInput: PredictionInput = {
      ...values,
      state: userProfile.state,
      district: userProfile.district,
      soilType: userProfile.soilType,
    };
    
    setFormInput(fullInput);

    try {
        const result = await predictAction(fullInput);

        if (result.type === 'success' && result.data) {
            setPrediction(result.data);
            toast({
                title: 'Prediction Successful',
                description: `Analysis for ${values.cropType} is complete.`,
            });
        } else {
            throw new Error(result.message || 'An unknown error occurred.');
        }
    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Prediction Failed',
            description: error.message,
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">New Prediction</CardTitle>
        <CardDescription>Enter the details below to predict your crop yield and market price.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="cropType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Crop Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a crop" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {cropTypes.map(crop => <SelectItem key={crop} value={crop}>{crop}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="landArea"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Land Area (hectares)</FormLabel>
                    <FormControl><Input type="number" step="0.1" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rainfall"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Annual Rainfall (mm)</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="temperature"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Average Temperature (°C)</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="humidity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Average Humidity (%)</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-4 w-4" />
                  Run Prediction
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
