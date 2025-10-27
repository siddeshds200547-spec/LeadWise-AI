'use server';
/**
 * @fileOverview Automatically segments leads based on shared characteristics.
 *
 * - segmentLeadsByCharacteristics - A function to segment leads based on traits.
 * - SegmentLeadsByCharacteristicsInput - The input type for the segmentLeadsByCharacteristics function.
 * - SegmentLeadsByCharacteristicsOutput - The return type for the segmentLeadsByCharacteristics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SegmentLeadsByCharacteristicsInputSchema = z.object({
  leadData: z.string().describe('JSON string containing lead data, each object having properties like name, email, company, job title, industry, engagement score, etc.'),
  segmentationCriteria: z.string().describe('Description of what segmentations the user wants to make and the characteristics of leads in each segment, e.g., "Segment leads by industry and job title."'),
});
export type SegmentLeadsByCharacteristicsInput = z.infer<typeof SegmentLeadsByCharacteristicsInputSchema>;

const SegmentLeadsByCharacteristicsOutputSchema = z.object({
  segments: z.string().describe('JSON string containing an array of lead segments, where each segment is an object with a name and an array of lead objects.'),
});
export type SegmentLeadsByCharacteristicsOutput = z.infer<typeof SegmentLeadsByCharacteristicsOutputSchema>;

export async function segmentLeadsByCharacteristics(input: SegmentLeadsByCharacteristicsInput): Promise<SegmentLeadsByCharacteristicsOutput> {
  return segmentLeadsByCharacteristicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'segmentLeadsByCharacteristicsPrompt',
  input: {schema: SegmentLeadsByCharacteristicsInputSchema},
  output: {schema: SegmentLeadsByCharacteristicsOutputSchema},
  prompt: `You are an expert marketing analyst who specializes in lead segmentation.

You will receive lead data and segmentation criteria and return a JSON string containing an array of lead segments.

The leadData is:
{{{leadData}}}

The segmentationCriteria are:
{{{segmentationCriteria}}}

Return a JSON string that is valid and can be parsed by JSON.parse().
`,
});

const segmentLeadsByCharacteristicsFlow = ai.defineFlow(
  {
    name: 'segmentLeadsByCharacteristicsFlow',
    inputSchema: SegmentLeadsByCharacteristicsInputSchema,
    outputSchema: SegmentLeadsByCharacteristicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
