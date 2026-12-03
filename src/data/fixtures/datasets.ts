/**
 * Data sets for the dev-only /dev/[dataset] route. They have the same shape as the real
 * data, so the components render them exactly as they render the real page. "worst" holds
 * the longest realistic values; keep it as the regression check for layout changes.
 */
import type {Project} from '../projects';
import type {Role} from '../work';
import type {Tools} from '../about';
import type {Identity, Profile} from '../site';
import {siteConfig, profiles} from '../site';
import {roles} from '../work';
import {sideProjects} from '../projects';
import {tools} from '../about';
import wideLogo from './wide-logo.svg';
import tallLogo from './tall-logo.svg';
import climbAlong from '../../assets/projects/climbalong.svg';

export interface Dataset {
  identity: Identity;
  links: Profile[];
  contact: {email: string; profiles: Profile[]};
  roles: Role[];
  exploring: string;
  sideProjects: Project[];
  tools: Tools;
}

const demo: Dataset = {
  identity: siteConfig,
  links: [profiles.linkedin, profiles.github],
  contact: {email: siteConfig.email, profiles: Object.values(profiles)},
  roles,
  exploring: tools.exploring,
  sideProjects,
  tools,
};

const longEmail = 'bartholomew.fitzgerald@northwind-industries-holdings.example.com';

const longProject: Project = {
  kind: 'work',
  type: 'Web application, at Northwind',
  title: 'Northwind Industries Holdings Customer Self-Service and Partner Onboarding Portal',
  description:
    'Self-service portal for 40,000 business customers across the Nordics and the Baltics. I owned the frontend from the first prototype to the public launch, including the design system, the multi-step onboarding flow with document upload, the accessibility audit and the migration away from the legacy jQuery application, while also mentoring two junior developers.',
  stack: ['@aws-sdk/client-cognito-identity-provider', '@tanstack/svelte-query', 'TypeScript', 'Amazon Web Services CDK'],
  url: 'https://app.customer-self-service.northwind-industries-holdings.example.com/',
  linkLabel: 'app.customer-self-service.northwind-industries-holdings.example.com',
  logo: wideLogo,
};

const worstSideProjects: Project[] = [
  {...longProject, kind: 'side'},
  {
    kind: 'side',
    type: 'Website',
    title: 'Ø',
    description: '',
    stack: ['Astro'],
    url: 'https://ø.dk/',
    linkLabel: 'ø.dk',
    logo: tallLogo,
  },
  {
    kind: 'side',
    type: 'Website',
    title: 'Ærø Færgeoverfart & Søndervig Strandhotel 🎣',
    description: 'Booking side for færgen og hotellet, på dansk og engelsk.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Hono', 'Drizzle', 'PostgreSQL', 'Better Auth', 'Expo', 'Sentry', 'PostHog', 'Stripe', 'Resend', 'Cloudflare Workers', 'Playwright', 'Vitest'],
    url: 'https://aeroe-faergeoverfart.dk/',
    linkLabel: 'aeroe-faergeoverfart.dk',
    logo: climbAlong,
  },
];

const worst: Dataset = {
  identity: {
    name: 'Aleksandra Wiśniewska-Kowalczyk',
    role: 'Senior Fullstack Software Developer and Frontend Platform Lead',
    location: 'Frederiksberg, Copenhagen, Denmark',
    email: longEmail,
  },
  links: [
    {label: 'LinkedIn', href: 'https://www.linkedin.com/'},
    {label: 'GitHub', href: 'https://github.com/'},
    {label: 'Bluesky', href: 'https://bsky.app/'},
    {label: 'Mastodon', href: 'https://mastodon.social/'},
  ],
  contact: {
    email: longEmail,
    profiles: [
      {label: 'LinkedIn', href: 'https://www.linkedin.com/'},
      {label: 'GitHub', href: 'https://github.com/'},
      {label: 'Bluesky', href: 'https://bsky.app/'},
    ],
  },
  roles: [
    {
      version: 'v10.12.0-beta.3',
      date: 'Sep 2019 – Aug 2021',
      title: 'Kundeserviceplatformsudvikler, Northwind Industries Holdings',
      changes: [
        {
          kind: 'Changed',
          text: 'Moved the customer portal from https://legacy.customer-self-service.northwind-industries-holdings.example.com/portal/index.jsp to the new SvelteKit application without downtime.',
        },
        {kind: 'Added', text: 'SSO.'},
        {kind: 'Added', text: 'A shared design system, used by four product teams, with tokens, components and documentation.'},
        {kind: 'Changed', text: 'Cut the largest contentful paint on the dashboard from 4.8 s to 1.2 s.'},
      ],
      shipped: [longProject, {...longProject, title: 'Ø', description: '', stack: ['Astro'], logo: tallLogo}],
    },
    ...roles.slice(1, 2),
  ],
  exploring:
    'How agents can sharpen my development work: https://docs.example.com/guides/agentic-code-review-with-continuous-integration-pipelines',
  sideProjects: worstSideProjects,
  tools: {
    daily: ['TypeScript', '@aws-sdk/client-cognito-identity-provider', 'Spring Boot', 'PostgreSQL', 'Amazon Web Services CDK'],
    sideProjects: ['SvelteKit', '@tanstack/svelte-query', 'React Native', 'Hono', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Cloudflare Workers', 'Playwright', 'Vitest', 'Storybook'],
    exploring: '',
  },
};

const empty: Dataset = {
  ...demo,
  links: [],
  contact: {email: siteConfig.email, profiles: []},
  roles: [],
  exploring: '',
  sideProjects: [],
  tools: {daily: [], sideProjects: [], exploring: ''},
};

const one: Dataset = {
  ...demo,
  links: [profiles.github],
  contact: {email: siteConfig.email, profiles: [profiles.github]},
  roles: [{...roles[0], shipped: roles[0].shipped?.slice(0, 1).map((project) => ({...project, stack: project.stack.slice(0, 1)}))}],
  sideProjects: sideProjects.slice(0, 1).map((project) => ({...project, stack: project.stack.slice(0, 1)})),
  tools: {daily: ['TypeScript'], sideProjects: ['SvelteKit'], exploring: tools.exploring},
};

export const datasets: {name: string; label: string; data: Dataset}[] = [
  {name: 'demo', label: 'Demo data', data: demo},
  {name: 'worst', label: 'Worst case', data: worst},
  {name: 'empty', label: 'Empty', data: empty},
  {name: 'one', label: 'One', data: one},
];
