// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Identifies ingredients from a text description.
 *
 * - identifyIngredientsFromText - A function that handles the ingredient identification process.
 * - IdentifyIngredientsFromTextInput - The input type for the identifyIngredientsFromText function.
 * - IdentifyIngredientsFromTextOutput - The return type for the identifyIngredientsFromText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyIngredientsFromTextInputSchema = z.object({
  text: z.string().describe('A text description of ingredients (e.g., \'2 tomatoes, 1 onion, some garlic\').'),
});
export type IdentifyIngredientsFromTextInput = z.infer<typeof IdentifyIngredientsFromTextInputSchema>;

const IdentifyIngredientsFromTextOutputSchema = z.object({
  ingredients: z.array(z.string()).describe('An array of identified ingredients.'),
});
export type IdentifyIngredientsFromTextOutput = z.infer<typeof IdentifyIngredientsFromTextOutputSchema>;

export async function identifyIngredientsFromText(input: IdentifyIngredientsFromTextInput): Promise<IdentifyIngredientsFromTextOutput> {
  return identifyIngredientsFromTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyIngredientsFromTextPrompt',
  input: {schema: IdentifyIngredientsFromTextInputSchema},
  output: {schema: IdentifyIngredientsFromTextOutputSchema},
  prompt: `You are an expert recipe assistant. Please identify the individual ingredients from the following text description. Return a list of the ingredients.

Text: {{{text}}}`,
});

const identifyIngredientsFromTextFlow = ai.defineFlow(
  {
    name: 'identifyIngredientsFromTextFlow',
    inputSchema: IdentifyIngredientsFromTextInputSchema,
    outputSchema: IdentifyIngredientsFromTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
