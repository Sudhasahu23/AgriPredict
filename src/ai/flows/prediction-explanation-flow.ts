'use server';
/**
 * @fileOverview An AI agent that provides explanations for crop yield and market price predictions.
 *
 * - explainPrediction - A function that generates an explanation for crop yield and market price predictions.
 * - PredictionExplanationInput - The input type for the explainPrediction function.
 * - PredictionExplanationOutput - The return type for the explainPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictionExplanationInputSchema = z.object({
  cropType: z.string().describe('The type of crop being predicted.'),
  state: z.string().describe('The state where the farm is located.'),
  district: z.string().describe('The district where the farm is located.'),
  soilType: z.string().describe('The type of soil.'),
  landArea: z.number().describe('The land area in hectares.'),
  rainfall: z.number().describe('The annual rainfall in millimeters (mm).'),
  temperature: z.number().describe('The average temperature in Celsius (°C).'),
  humidity: z.number().describe('The average humidity in percentage (%).'),
  predictedYield: z
    .number()
    .describe('The predicted crop yield in tons per hectare.'),
  predictedPrice: z.number().describe('The predicted market price per unit.'),
});
export type PredictionExplanationInput = z.infer<
  typeof PredictionExplanationInputSchema
>;

const PredictionExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A detailed explanation of the crop yield and market price prediction.'),
});
export type PredictionExplanationOutput = z.infer<
  typeof PredictionExplanationOutputSchema
>;

export async function explainPrediction(
  input: PredictionExplanationInput
): Promise<PredictionExplanationOutput> {
  return predictionExplanationFlow(input);
}

const explanationPrompt = ai.definePrompt({
  name: 'predictionExplanationPrompt',
  input: {schema: PredictionExplanationInputSchema},
  output: {schema: PredictionExplanationOutputSchema},
  prompt:
    `You are an expert agricultural advisor and economist. Your task is to provide a clear, detailed, and actionable explanation to a farmer regarding their predicted crop yield and market price.

Explain how each of the following factors influences both the predicted yield and the predicted price. Structure your explanation logically, starting with yield factors and then price factors. Ensure the language is easy for a farmer to understand and highlights key takeaways.

--- Input Factors ---
Crop Type: {{{cropType}}}
State: {{{state}}}
District: {{{district}}}
Soil Type: {{{soilType}}}
Land Area: {{{landArea}}} hectares
Rainfall: {{{rainfall}}} mm
Temperature: {{{temperature}}} °C
Humidity: {{{humidity}}} %

--- Prediction Results ---
Predicted Crop Yield: {{{predictedYield}}} tons per hectare
Predicted Market Price: {{{predictedPrice}}} per unit

--- Explanation ---
`,
});

const predictionExplanationFlow = ai.defineFlow(
  {
    name: 'predictionExplanationFlow',
    inputSchema: PredictionExplanationInputSchema,
    outputSchema: PredictionExplanationOutputSchema,
  },
  async (input) => {
    const {output} = await explanationPrompt(input);
    return output!;
  }
);
