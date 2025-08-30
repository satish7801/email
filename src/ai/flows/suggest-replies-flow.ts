'use server';
/**
 * @fileOverview A flow for generating suggested email replies.
 *
 * - suggestReplies - A function that suggests replies to an email.
 */

import {ai} from '@/ai/genkit';
import {
  SuggestRepliesInputSchema,
  type SuggestRepliesInput,
  SuggestRepliesOutputSchema,
  type SuggestRepliesOutput,
} from '@/lib/types';
import { gemini15Pro } from '@genkit-ai/googleai';

export async function suggestReplies(
  input: SuggestRepliesInput
): Promise<SuggestRepliesOutput> {
  return suggestRepliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRepliesPrompt',
  input: {schema: SuggestRepliesInputSchema},
  output: {schema: SuggestRepliesOutputSchema},
  prompt: `You are an expert in communication and can quickly suggest email replies.
Given the following email body, please generate exactly 3 short and concise reply suggestions.
The suggestions should be distinct and cover different tones (e.g., positive, inquisitive, neutral).

Email Body:
{{{emailBody}}}
`,
});

const suggestRepliesFlow = ai.defineFlow(
  {
    name: 'suggestRepliesFlow',
    inputSchema: SuggestRepliesInputSchema,
    outputSchema: SuggestRepliesOutputSchema,
    model: gemini15Pro,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
