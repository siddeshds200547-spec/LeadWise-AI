'use server';
/**
 * @fileOverview Generates targeted ad copy for a lead.
 *
 * - generateAdCopy - A function to generate ad copy.
 * - GenerateAdCopyInput - The input type for the generateAdCopy function.
 * - GenerateAdCopyOutput - The return type for the generateAdCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdCopyInputSchema = z.object({
  leadInfo: z.string().describe('JSON string of lead information, including name, company, job title, and industry.'),
  goal: z.string().describe('The primary goal of the ad (e.g., "Keep our solution top-of-mind", "Drive to a landing page").'),
});
export type GenerateAdCopyInput = z.infer<typeof GenerateAdCopyInputSchema>;

const GenerateAdCopyOutputSchema = z.object({
  headline: z.string().describe('A catchy headline for the ad.'),
  body: z.string().describe('The persuasive body text of the ad.'),
});
export type GenerateAdCopyOutput = z.infer<typeof GenerateAdCopyOutputSchema>;

export async function generateAdCopy(input: GenerateAdCopyInput): Promise<GenerateAdCopyOutput> {
  return generateAdCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdCopyPrompt',
  input: {schema: GenerateAdCopyInputSchema},
  output: {schema: GenerateAdCopyOutputSchema},
  prompt: `You are a professional advertising copywriter.

You will receive lead information and a goal for an ad campaign. Use this to craft compelling ad copy.

Lead Information:
{{{leadInfo}}}

Ad Goal:
{{{goal}}}

Generate a short, punchy headline and a persuasive body text for a digital ad.
Return a valid JSON object with 'headline' and 'body' fields.
`,
});

const generateAdCopyFlow = ai.defineFlow(
  {
    name: 'generateAdCopyFlow',
    inputSchema: GenerateAdCopyInputSchema,
    outputSchema: GenerateAdCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
