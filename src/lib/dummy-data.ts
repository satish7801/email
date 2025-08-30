import type { Email } from './types';

export const dummyEmails: Email[] = [
  {
    id: '1',
    from: 'Brenda Song',
    subject: 'Project Update: Q3 Goals',
    body: `
      <p>Hi Team,</p>
      <p>Just a quick update on our Q3 goals. We're on track to meet our targets for the new feature launch. I've attached the latest progress report for your review.</p>
      <p>Let's keep up the great work!</p>
      <br>
      <p>Best,</p>
      <p>Brenda</p>
    `,
    preview: "Just a quick update on our Q3 goals. We're on track...",
    date: '3:45 PM',
    isRead: false,
    labels: ['Project X', 'Q3'],
    contact: {
      name: 'Brenda Song',
      email: 'brenda.s@example.com',
      avatar: 'https://picsum.photos/seed/brenda/100/100',
      status: 'Online',
      team: [
        { name: 'Alex Johnson', avatar: 'https://picsum.photos/seed/alex/100/100' },
        { name: 'Maria Garcia', avatar: 'https://picsum.photos/seed/maria/100/100' },
      ],
    },
  },
  {
    id: '2',
    from: 'Alex Johnson',
    subject: 'Re: Design Mockups',
    body: `
      <p>Thanks for sending these over! The new mockups look fantastic. I have a few minor feedback points, mostly around the color palette for the dashboard widgets.</p>
      <p>Can we schedule a quick 15-minute call to discuss this afternoon?</p>
      <br>
      <p>Cheers,</p>
      <p>Alex</p>
    `,
    preview: 'Thanks for sending these over! The new mockups look fantastic...',
    date: '1:20 PM',
    isRead: false,
    labels: ['Design', 'Feedback'],
    contact: {
      name: 'Alex Johnson',
      email: 'alex.j@example.com',
      avatar: 'https://picsum.photos/seed/alex/100/100',
      status: 'Away',
      team: [
        { name: 'Brenda Song', avatar: 'https://picsum.photos/seed/brenda/100/100' },
        { name: 'Maria Garcia', avatar: 'https://picsum.photos/seed/maria/100/100' },
      ],
    },
  },
  {
    id: '3',
    from: 'Maria Garcia',
    subject: 'Weekly Marketing Report',
    body: `
      <p>Hello everyone,</p>
      <p>Attached is the weekly marketing report. Key highlights include a 15% increase in organic traffic and a successful launch of our new ad campaign on social media.</p>
      <p>Full details and metrics are in the attached PDF.</p>
      <br>
      <p>Best regards,</p>
      <p>Maria Garcia</p>
    `,
    preview: 'Attached is the weekly marketing report. Key highlights include...',
    date: '11:10 AM',
    isRead: true,
    labels: ['Marketing', 'Reports'],
    contact: {
      name: 'Maria Garcia',
      email: 'maria.g@example.com',
      avatar: 'https://picsum.photos/seed/maria/100/100',
      status: 'Online',
      team: [
        { name: 'Brenda Song', avatar: 'https://picsum.photos/seed/brenda/100/100' },
        { name: 'Alex Johnson', avatar: 'https://picsum.photos/seed/alex/100/100' },
      ],
    },
  },
  {
    id: '4',
    from: 'Dev Team',
    subject: 'Deployment Notification: v2.5.1',
    body: `
      <p>This is an automated notification.</p>
      <p>Version 2.5.1 has been successfully deployed to production. This release includes several bug fixes and performance improvements.</p>
      <p>The full changelog is available on our internal wiki.</p>
    `,
    preview: 'Version 2.5.1 has been successfully deployed to production...',
    date: '9:00 AM',
    isRead: true,
    labels: ['Deployment', 'Tech'],
    contact: {
      name: 'Dev Team',
      email: 'dev-team@example.com',
      avatar: 'https://picsum.photos/seed/dev/100/100',
      status: 'Offline',
      team: [],
    },
  },
  {
    id: '5',
    from: 'HR Department',
    subject: 'Upcoming Company-Wide Holiday',
    body: `
      <p>Dear Employees,</p>
      <p>This is a reminder that the office will be closed next Monday in observance of the public holiday.</p>
      <p>We hope you have a wonderful and restful long weekend!</p>
      <br>
      <p>Sincerely,</p>
      <p>The HR Team</p>
    `,
    preview: 'This is a reminder that the office will be closed next Monday...',
    date: 'Yesterday',
    isRead: true,
    labels: [],
    contact: {
      name: 'HR Department',
      email: 'hr@example.com',
      avatar: 'https://picsum.photos/seed/hr/100/100',
      status: 'Offline',
      team: [],
    },
  },
];
