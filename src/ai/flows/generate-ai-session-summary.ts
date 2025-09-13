'use server';

/**
 * @fileOverview Generates a summary of a study session using AI, including key discussion points,
 * shared resources, and unanswered questions. This flow is triggered automatically after each study session.
 *
 * - generateAiSessionSummary - A function that handles the AI session summary generation process.
 * - GenerateAiSessionSummaryInput - The input type for the generateAiSessionSummary function.
 * - GenerateAiSessionSummaryOutput - The return type for the generateAiSessionSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiSessionSummaryInputSchema = z.object({
  transcript: z
    .string()
    .describe('The transcript of the study session.'),
  resources: z.array(z.string()).describe('A list of shared resources (docs, links, notes).'),
});
export type GenerateAiSessionSummaryInput = z.infer<typeof GenerateAiSessionSummaryInputSchema>;

const GenerateAiSessionSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise bulleted summary of the session.'),
  nextSteps: z
    .string()
    .describe('An actionable study plan with next steps.'),
  unansweredQuestions: z
    .string()
    .describe('A list of any unanswered questions asked during the session.'),
});
export type GenerateAiSessionSummaryOutput = z.infer<typeof GenerateAiSessionSummaryOutputSchema>;

export async function generateAiSessionSummary(input: GenerateAiSessionSummaryInput): Promise<GenerateAiSessionSummaryOutput> {
  return generateAiSessionSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiSessionSummaryPrompt',
  input: {schema: GenerateAiSessionSummaryInputSchema},
  output: {schema: GenerateAiSessionSummaryOutputSchema},
  prompt: `You are an AI assistant that automatically generates summaries of study sessions.

  Given the transcript of the session and a list of shared resources, you will generate:
  - A concise bulleted summary of the session, including key discussion points.
  - An actionable study plan with next steps.
  - A list of any unanswered questions asked during the session.

  Transcript: {{{transcript}}}
  Shared Resources: {{#each resources}}{{{this}}}
{{/each}}

  Summary:
  `,
});

const generateAiSessionSummaryFlow = ai.defineFlow(
  {
    name: 'generateAiSessionSummaryFlow',
    inputSchema: GenerateAiSessionSummaryInputSchema,
    outputSchema: GenerateAiSessionSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
