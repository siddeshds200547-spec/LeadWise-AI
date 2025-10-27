'use server';

/**
 * @fileOverview A lead score generation AI agent.
 *
 * - generateLeadScore - A function that handles the lead score generation process.
 * - GenerateLeadScoreInput - The input type for the generateLeadScore function.
 * - GenerateLeadScoreOutput - The return type for the generateLeadScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLeadScoreInputSchema = z.object({
  leadData: z
    .string()
    .describe("All available lead information, including demographics, behavior, engagement history, and any other relevant data."),
});
export type GenerateLeadScoreInput = z.infer<typeof GenerateLeadScoreInputSchema>;

const GenerateLeadScoreOutputSchema = z.object({
  leadScore: z.number().describe('A numerical score representing the lead quality (e.g., 1-100).'),
  rationale: z.string().describe('Explanation of why the lead received the given score.'),
});
export type GenerateLeadScoreOutput = z.infer<typeof GenerateLeadScoreOutputSchema>;

export async function generateLeadScore(input: GenerateLeadScoreInput): Promise<GenerateLeadScoreOutput> {
  return generateLeadScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLeadScorePrompt',
  input: {schema: GenerateLeadScoreInputSchema},
  output: {schema: GenerateLeadScoreOutputSchema},
  prompt: `You are an AI assistant designed to generate lead scores based on provided lead data.

  Analyze the following lead data and generate a lead score between 1 and 100, where 100 is the highest possible score.
  Also, provide a rationale for the assigned score.

  Lead Data: {{{leadData}}}
  \n  Respond with leadScore (number between 1 and 100) and rationale (string explaining the score). Do not include any other text in your response.
  `,
});

const generateLeadScoreFlow = ai.defineFlow(
  {
    name: 'generateLeadScoreFlow',
    inputSchema: GenerateLeadScoreInputSchema,
    outputSchema: GenerateLeadScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
