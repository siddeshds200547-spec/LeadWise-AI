'use server';
/**
 * @fileOverview Generates a personalized email draft for a lead.
 *
 * - generateEmailDraft - A function to generate a personalized email draft.
 * - GenerateEmailDraftInput - The input type for the generateEmailDraft function.
 * - GenerateEmailDraftOutput - The return type for the generateEmailDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEmailDraftInputSchema = z.object({
  leadInfo: z.string().describe('JSON string of lead information, including name, company, job title, and recent interactions.'),
  emailGoal: z.string().describe('The primary goal of the email (e.g., "Follow-up", "Introductory Offer", "Meeting Request").'),
});
export type GenerateEmailDraftInput = z.infer<typeof GenerateEmailDraftInputSchema>;

const GenerateEmailDraftOutputSchema = z.object({
  subject: z.string().describe('A compelling subject line for the email.'),
  body: z.string().describe('The personalized body of the email, written in a professional and engaging tone.'),
});
export type GenerateEmailDraftOutput = z.infer<typeof GenerateEmailDraftOutputSchema>;

export async function generateEmailDraft(input: GenerateEmailDraftInput): Promise<GenerateEmailDraftOutput> {
  return generateEmailDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEmailDraftPrompt',
  input: {schema: GenerateEmailDraftInputSchema},
  output: {schema: GenerateEmailDraftOutputSchema},
  prompt: `You are an expert sales assistant who writes compelling, personalized emails to leads.

You will receive lead information and a goal for the email. Use this to craft a personalized email draft including a subject line and body.

Lead Information:
{{{leadInfo}}}

Email Goal:
{{{emailGoal}}}

Generate a professional and engaging email. The tone should be friendly but not overly casual.
Return a valid JSON object with 'subject' and 'body' fields.
`,
});

const generateEmailDraftFlow = ai.defineFlow(
  {
    name: 'generateEmailDraftFlow',
    inputSchema: GenerateEmailDraftInputSchema,
    outputSchema: GenerateEmailDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
