import {z} from 'zod';

export interface Contact {
  name: string;
  email: string;
  avatar: string;
  status: 'Online' | 'Offline' | 'Away';
  team: { name: string, avatar: string }[];
}

export interface Email {
  id: string;
  from: string;
  subject: string;
  body: string;
  preview: string;
  date: string;
  isRead: boolean;
  contact: Contact;
  labels: string[];
}

export const SuggestRepliesInputSchema = z.object({
  emailBody: z.string().describe('The body of the email to reply to.'),
});
export type SuggestRepliesInput = z.infer<typeof SuggestRepliesInputSchema>;

export const SuggestRepliesOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of 3 suggested replies.'),
});
export type SuggestRepliesOutput = z.infer<typeof SuggestRepliesOutputSchema>;
