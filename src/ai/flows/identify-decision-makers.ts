'use server';
/**
 * @fileOverview Identifies decision-makers from a list of leads.
 *
 * - identifyDecisionMakers - A function to identify decision-makers.
 * - IdentifyDecisionMakersInput - The input type for the identifyDecisionMakers function.
 * - IdentifyDecisionMakersOutput - The return type for the identifyDecisionMakers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeadSchema = z.object({
    name: z.string(),
    company: z.string(),
    jobTitle: z.string(),
    // Allow any other properties
}).catchall(z.any());

const IdentifyDecisionMakersInputSchema = z.object({
  leads: z.array(LeadSchema).describe('An array of lead objects, each with at least name, company, and jobTitle.'),
});
export type IdentifyDecisionMakersInput = z.infer<typeof IdentifyDecisionMakersInputSchema>;

const IdentifyDecisionMakersOutputSchema = z.object({
  decisionMakers: z.array(LeadSchema).describe('An array of leads identified as decision-makers.'),
});
export type IdentifyDecisionMakersOutput = z.infer<typeof IdentifyDecisionMakersOutputSchema>;

export async function identifyDecisionMakers(input: IdentifyDecisionMakersInput): Promise<IdentifyDecisionMakersOutput> {
  return identifyDecisionMakersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyDecisionMakersPrompt',
  input: {schema: IdentifyDecisionMakersInputSchema},
  output: {schema: IdentifyDecisionMakersOutputSchema},
  prompt: `You are an expert in sales and lead qualification. Your task is to identify decision-makers from a list of leads.

  A decision-maker is typically a person with a title that indicates authority and budget control, such as C-level executives (CEO, CTO, CIO), Vice Presidents (VP), Directors, or Heads of Departments.
  
  Analyze the job titles in the provided list of leads. Return a new list containing only the leads that you identify as decision-makers.

  Leads:
  {{{json leads}}}
  
  Return your response as a valid JSON object with a 'decisionMakers' key, which is an array of the identified leads.
  `,
});

const identifyDecisionMakersFlow = ai.defineFlow(
  {
    name: 'identifyDecisionMakersFlow',
    inputSchema: IdentifyDecisionMakersInputSchema,
    outputSchema: IdentifyDecisionMakersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
