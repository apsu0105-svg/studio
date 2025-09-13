'use server';

/**
 * @fileOverview Summarizes a study session using AI, including key discussion points,
 *  shared resources, suggested next steps, and unanswered questions.
 *
 * - summarizeSession - A function that handles the session summarization process.
 * - SummarizeSessionInput - The input type for the summarizeSession function.
 * - SummarizeSessionOutput - The return type for the summarizeSession function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSessionInputSchema = z.object({
  transcript: z
    .string()
    .describe('The transcript of the study session.'),
  resources: z.array(z.string()).describe('A list of shared resources (docs, links, notes).'),
});
export type SummarizeSessionInput = z.infer<typeof SummarizeSessionInputSchema>;

const SummarizeSessionOutputSchema = z.object({
  summary: z.string().describe('A concise bulleted summary of the session.'),
  nextSteps: z
    .string()
    .describe('An actionable study plan with next steps.'),
  unansweredQuestions: z
    .string()
    .describe('A list of any unanswered questions asked during the session.'),
});
export type SummarizeSessionOutput = z.infer<typeof SummarizeSessionOutputSchema>;

export async function summarizeSession(input: SummarizeSessionInput): Promise<SummarizeSessionOutput> {
  return summarizeSessionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSessionPrompt',
  input: {schema: SummarizeSessionInputSchema},
  output: {schema: SummarizeSessionOutputSchema},
  prompt: `You are an AI assistant that summarizes study sessions.

  Given the transcript of the session and a list of shared resources, you will generate:
  - A concise bulleted summary of the session, including key discussion points.
  - An actionable study plan with next steps.
  - A list of any unanswered questions asked during the session.

  Transcript: {{{transcript}}}
  Shared Resources: {{#each resources}}{{{this}}}\n{{/each}}

  Summary:
  `, // Note: the output schema descriptions are provided to the LLM to request a specific format.
});

const summarizeSessionFlow = ai.defineFlow(
  {
    name: 'summarizeSessionFlow',
    inputSchema: SummarizeSessionInputSchema,
    outputSchema: SummarizeSessionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
