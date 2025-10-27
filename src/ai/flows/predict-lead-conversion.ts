'use server';

/**
 * @fileOverview Predicts the likelihood of a lead converting.
 *
 * - predictLeadConversion - A function that predicts lead conversion probability.
 * - PredictLeadConversionInput - The input type for the predictLeadConversion function.
 * - PredictLeadConversionOutput - The return type for the predictLeadConversion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictLeadConversionInputSchema = z.object({
  leadData: z.string().describe('A comprehensive description of the lead, including demographics, interaction history, and engagement level.'),
  marketTrends: z.string().optional().describe('Optional: Current market trends and competitor analysis to refine the prediction.'),
});
export type PredictLeadConversionInput = z.infer<typeof PredictLeadConversionInputSchema>;

const PredictLeadConversionOutputSchema = z.object({
  conversionProbability: z
    .number()
    .describe('The probability (0-1) of the lead converting, based on the provided data and market analysis.'),
  leadingIndicators: z.string().describe('Key indicators and factors influencing the conversion probability.'),
  suggestedActions: z
    .string()
    .describe('Suggested actions to increase the likelihood of conversion based on the analysis.'),
});
export type PredictLeadConversionOutput = z.infer<typeof PredictLeadConversionOutputSchema>;

export async function predictLeadConversion(input: PredictLeadConversionInput): Promise<PredictLeadConversionOutput> {
  return predictLeadConversionFlow(input);
}

const predictLeadConversionPrompt = ai.definePrompt({
  name: 'predictLeadConversionPrompt',
  input: {schema: PredictLeadConversionInputSchema},
  output: {schema: PredictLeadConversionOutputSchema},
  prompt: `You are an AI-powered sales analyst specializing in lead conversion prediction.

  Analyze the provided lead data and market trends to predict the likelihood of the lead converting into a customer. Provide a conversion probability score (0-1), identify the leading indicators influencing the score, and suggest actions to improve the chances of conversion.

  Lead Data: {{{leadData}}}
  Market Trends: {{{marketTrends}}}

  Consider all available data to provide an accurate and actionable prediction.
  Return your answer as a well-formed JSON object.
  `,
});

const predictLeadConversionFlow = ai.defineFlow(
  {
    name: 'predictLeadConversionFlow',
    inputSchema: PredictLeadConversionInputSchema,
    outputSchema: PredictLeadConversionOutputSchema,
  },
  async input => {
    const {output} = await predictLeadConversionPrompt(input);
    return output!;
  }
);
