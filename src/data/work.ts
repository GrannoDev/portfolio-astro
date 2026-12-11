export interface Role {
  date: string;
  title: string;
  description: string;
}

export const workSummary = 'Four years at Northtech, from intern to lead.';

export const roles: Role[] = [
  {
    date: 'Now',
    title: 'Frontend lead, Northtech',
    description:
      'I lead frontend development on ClimbAlong. I design the Angular architecture, build shared UI components and improve web performance.',
  },
  {
    date: '2023',
    title: 'Fullstack developer, Northtech',
    description: 'I built web applications and APIs with TypeScript, Angular and Java.',
  },
  {
    date: '2022',
    title: 'Intern, Northtech',
    description: 'I helped redesign ClimbAlong and added features to its scoreboard.',
  },
  {
    date: '2020',
    title: 'Computer science, Cphbusiness Academy',
    description: 'I studied software engineering and built fullstack web applications through practical projects.',
  },
];
