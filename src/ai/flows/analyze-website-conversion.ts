'use server';
/**
 * @fileOverview Analyzes a website for its lead generation and conversion strategies.
 *
 * - analyzeWebsiteConversion - A function to analyze a website.
 * - AnalyzeWebsiteConversionInput - The input type for the analyzeWebsiteConversion function.
 * - AnalyzeWebsiteConversionOutput - The return type for the analyzeWebsiteConversion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeWebsiteConversionInputSchema = z.object({
  websiteUrl: z.string().url().describe('The URL of the website to analyze.'),
});
export type AnalyzeWebsiteConversionInput = z.infer<typeof AnalyzeWebsiteConversionInputSchema>;

const AnalyzeWebsiteConversionOutputSchema = z.object({
  analysis: z.object({
    strengths: z.string().describe('Key strengths of the website\'s lead generation and conversion strategy.'),
    weaknesses: z.string().describe('Key weaknesses or missed opportunities in the website\'s strategy.'),
    suggestions: z.string().describe('Actionable suggestions to improve lead capture and conversion rates.'),
  }),
  scores: z.object({
      leadCaptureEffectiveness: z.number().min(0).max(100).describe('Score from 0-100 for how effectively the site captures leads.'),
      valuePropositionClarity: z.number().min(0).max(100).describe('Score from 0-100 for the clarity and compelling nature of the value proposition.'),
      uxForConversion: z.number().min(0).max(100).describe('Score from 0-100 for how the user experience aids conversion.'),
      ctaPerformance: z.number().min(0).max(100).describe('Score from 0-100 for the clarity, visibility, and persuasiveness of Calls to Action.'),
      overallScore: z.number().min(0).max(100).describe('An overall score from 0-100 for the website\'s conversion potential.'),
  }),
});
export type AnalyzeWebsiteConversionOutput = z.infer<typeof AnalyzeWebsiteConversionOutputSchema>;

export async function analyzeWebsiteConversion(input: AnalyzeWebsiteConversionInput): Promise<AnalyzeWebsiteConversionOutput> {
  return analyzeWebsiteConversionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeWebsiteConversionPrompt',
  input: {schema: AnalyzeWebsiteConversionInputSchema},
  output: {schema: AnalyzeWebsiteConversionOutputSchema},
  prompt: `You are an expert conversion rate optimization (CRO) and lead generation specialist.

  Analyze the website at the following URL: {{{websiteUrl}}}

  Focus on the following areas:
  1.  **Lead Capture:** How effectively does the site capture visitor information (e.g., forms, newsletter sign-ups, CTAs)?
  2.  **Value Proposition:** Is the value proposition clear and compelling?
  3.  **User Experience (UX):** How does the UX contribute to or detract from conversion? (e.g., navigation, mobile experience, clarity).
  4.  **Calls to Action (CTAs):** Are the CTAs clear, visible, and persuasive?

  Based on your analysis, provide:
  1. A qualitative summary of its key strengths, weaknesses, and actionable suggestions.
  2. A quantitative scoring (0-100) for each of the four areas above, plus an 'overallScore'.

  Return your analysis as a valid JSON object.
`,
});

const analyzeWebsiteConversionFlow = ai.defineFlow(
  {
    name: 'analyzeWebsiteConversionFlow',
    inputSchema: AnalyzeWebsiteConversionInputSchema,
    outputSchema: AnalyzeWebsiteConversionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
