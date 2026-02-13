'use server';
/**
 * @fileOverview A Genkit flow for recommending suitable crops based on soil type and location.
 *
 * - cropRecommendation - A function that handles the crop recommendation process.
 * - CropRecommendationInput - The input type for the cropRecommendation function.
 * - CropRecommendationOutput - The return type for the cropRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationInputSchema = z.object({
  soilType: z.string().describe('The type of soil (e.g., sandy, clay, loamy).'),
  location: z.string().describe('The geographical location of the farm (e.g., State, District).'),
});
export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;

const CropRecommendationOutputSchema = z.object({
  recommendedCrops: z.array(z.string()).describe('A list of crops suitable for the given conditions.'),
  reasoning: z.string().describe('A brief explanation for the crop recommendations.'),
});
export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;

export async function cropRecommendation(input: CropRecommendationInput): Promise<CropRecommendationOutput> {
  return cropRecommendationFlow(input);
}

const cropRecommendationPrompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the provided soil type and location, recommend suitable crops that are likely to thrive and be profitable in that region.

Provide a list of recommended crops and a brief reasoning for your choices, considering the soil type and location's typical climate, and other relevant factors.

Soil Type: {{{soilType}}}
Location: {{{location}}}`,
});

const cropRecommendationFlow = ai.defineFlow(
  {
    name: 'cropRecommendationFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await cropRecommendationPrompt(input);
    return output!;
  }
);
