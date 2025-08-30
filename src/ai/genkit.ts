import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import { geminiPro } from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI()],
});
