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
