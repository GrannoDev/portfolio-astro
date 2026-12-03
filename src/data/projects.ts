import type {ImageMetadata} from 'astro';
import barepenge from '../assets/projects/barepenge.svg';
import climbAlong from '../assets/projects/climbalong.svg';
import knapOgHug from '../assets/projects/knap-og-hug.png';
import pirateWhist from '../assets/projects/pirate-whist.png';
import proClimbingLeague from '../assets/projects/pro-climbing-league.svg';
import silverball from '../assets/projects/silverball.png';

export interface Project {
  /** Work projects ship in the current release; side projects get their own section. */
  kind: 'work' | 'side';
  type: string;
  title: string;
  description: string;
  stack: string[];
  url: string;
  linkLabel: string;
  /** Shown as the project's preview, on a transparent background. */
  logo: ImageMetadata;
}

export const projects: Project[] = [
  {
    kind: 'work',
    type: 'Web application, at Northtech',
    title: 'Pro Climbing League',
    description:
      'Web application for a global climbing league. I built it end to end, including the qualification format, with content managed in Sanity.',
    stack: ['SvelteKit', 'TypeScript', 'Sanity', 'PostHog'],
    url: 'https://www.proclimbing.com/',
    linkLabel: 'proclimbing.com',
    logo: proClimbingLeague,
  },
  {
    kind: 'work',
    type: 'Product, at Northtech',
    title: 'ClimbAlong',
    description: 'Digital climbing platform. I help build performant user experiences and scalable application features.',
    stack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Tailwind CSS', 'PostgreSQL'],
    url: 'https://climbalong.com/',
    linkLabel: 'climbalong.com',
    logo: climbAlong,
  },
  {
    kind: 'side',
    type: 'Web application',
    title: 'Barepenge',
    description:
      'Collects a household’s subscriptions and fixed expenses in one place and shows how to split them, so everyone agrees on what each person transfers.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Hono', 'Drizzle', 'PostgreSQL', 'Better Auth'],
    url: 'https://barepenge.dk/',
    linkLabel: 'barepenge.dk',
    logo: barepenge,
  },
  {
    kind: 'side',
    type: 'Website',
    title: 'Silverball',
    description: 'Danish gaming pub centred on pinball culture, built for discoverability and a clear content experience.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    url: 'https://silverball.dk/',
    linkLabel: 'silverball.dk',
    logo: silverball,
  },
  {
    kind: 'side',
    type: 'Mobile app',
    title: 'Pirate Whist',
    description: 'Keeps whist scores straight: rounds, tricks and points, so the game stays about the cards and not the maths.',
    stack: ['React Native', 'Expo'],
    url: 'https://piratewhist.com/',
    linkLabel: 'piratewhist.com',
    logo: pirateWhist,
  },
  {
    kind: 'side',
    type: 'Web and mobile app',
    title: 'Knap & Hug',
    description:
      'Runs my fishing club with friends, on the web and as a mobile app: planning trips, logging catches and keeping everyone in the loop. Members only.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Hono', 'Drizzle', 'PostgreSQL', 'Better Auth', 'Expo'],
    url: 'https://knapoghug.com/',
    linkLabel: 'knapoghug.com',
    logo: knapOgHug,
  },
];

export const workProjects = projects.filter((project) => project.kind === 'work');
export const sideProjects = projects.filter((project) => project.kind === 'side');
