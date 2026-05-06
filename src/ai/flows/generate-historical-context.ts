'use server';
/**
 * @fileOverview A Genkit flow for generating historical context about Eurovision entities.
 *
 * - generateHistoricalContext - A function that generates a brief historical fact or summary.
 * - GenerateHistoricalContextInput - The input type for the generateHistoricalContext function.
 * - GenerateHistoricalContextOutput - The return type for the generateHistoricalContext function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateHistoricalContextInputSchema = z.object({
  entityType: z
    .enum(['year', 'artist', 'entry', 'country', 'national-final'])
    .describe(
      'The type of Eurovision entity to get historical context for (e.g., year, artist, entry).' 
    ),
  query: z
    .string()
    .describe(
      'The specific name or value of the entity (e.g., "1974", "ABBA", "Waterloo").'
    ),
});
export type GenerateHistoricalContextInput = z.infer<
  typeof GenerateHistoricalContextInputSchema
>;

const GenerateHistoricalContextOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A brief, engaging historical fact or contextual summary about the specified Eurovision entity.'
    ),
});
export type GenerateHistoricalContextOutput = z.infer<
  typeof GenerateHistoricalContextOutputSchema
>;

export async function generateHistoricalContext(
  input: GenerateHistoricalContextInput
): Promise<GenerateHistoricalContextOutput> {
  return generateHistoricalContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHistoricalContextPrompt',
  input: { schema: GenerateHistoricalContextInputSchema },
  output: { schema: GenerateHistoricalContextOutputSchema },
  prompt: `You are an expert on Eurovision history, providing engaging and concise historical facts.
Generate a brief, engaging historical fact or contextual summary for the following Eurovision entity:

Entity Type: {{{entityType}}}
Query: {{{query}}}

Ensure the summary is informative and captivating for a general audience.`,
});

const generateHistoricalContextFlow = ai.defineFlow(
  {
    name: 'generateHistoricalContextFlow',
    inputSchema: GenerateHistoricalContextInputSchema,
    outputSchema: GenerateHistoricalContextOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
