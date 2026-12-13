import type {ImageMetadata} from 'astro';
import barepenge from '../assets/projects/barepenge.svg';
import climbAlong from '../assets/projects/climbalong.svg';
import knapOgHug from '../assets/projects/knap-og-hug.png';
import pirateWhist from '../assets/projects/pirate-whist.png';
import proClimbingLeague from '../assets/projects/pro-climbing-league.svg';
import silverball from '../assets/projects/silverball.png';

export interface Project {
  kind: 'work' | 'side';
  type: string;
  title: string;
  description: string;
  stack: string[];
  url: string;
  iconSize?: number;
  logo: ImageMetadata;
}

export const projects: Project[] = [
  {
    kind: 'work',
    type: 'Web application, at Northtech',
    title: 'Pro Climbing League',
    description:
      'Pro Climbing League is an international climbing competition. The site explains how athletes qualify. Organizers can update the content without a developer.',
    stack: ['SvelteKit', 'TypeScript', 'Sanity', 'PostHog'],
    url: 'https://www.proclimbing.com/',
    iconSize: 30,
    logo: proClimbingLeague,
  },
  {
    kind: 'work',
    type: 'Product, at Northtech',
    title: 'ClimbAlong',
    description:
      'ClimbAlong helps climbing gyms run competitions. Organizers can track scores as climbers compete. The scoreboard lets climbers and spectators follow the results.',
    stack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Tailwind CSS', 'PostgreSQL'],
    url: 'https://climbalong.com/',
    iconSize: 22,
    logo: climbAlong,
  },
  {
    kind: 'side',
    type: 'Web application',
    title: 'Barepenge',
    description:
      'Barepenge puts a household’s recurring bills and subscriptions in one place. It splits the costs between the people who share them. Each person can see exactly how much to transfer.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Hono', 'Drizzle', 'PostgreSQL', 'Better Auth'],
    url: 'https://barepenge.dk/',
    iconSize: 30,
    logo: barepenge,
  },
  {
    kind: 'side',
    type: 'Website',
    title: 'Silverball',
    description:
      'Silverball is a Danish pub where people meet to play pinball. The website helps players find the pub. New visitors can see what to expect before they go.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    url: 'https://silverball.dk/',
    logo: silverball,
  },
  {
    kind: 'side',
    type: 'Mobile app',
    title: 'Pirate Whist',
    description:
      'Pirate Whist keeps score during a game of whist. Players enter the tricks they take in each round. The app adds up the points so nobody has to keep a paper tally.',
    stack: ['React Native', 'Expo'],
    url: 'https://piratewhist.com/',
    logo: pirateWhist,
  },
  {
    kind: 'side',
    type: 'Web and mobile app',
    title: 'Knap & Hug',
    description:
      'Knap & Hug is a private app for the fishing club I run with friends. We use it to plan trips and log our catches. Members can follow the same updates on the web or on a phone.',
    stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Hono', 'Drizzle', 'PostgreSQL', 'Better Auth', 'Expo'],
    url: 'https://knapoghug.com/',
    logo: knapOgHug,
  },
];
