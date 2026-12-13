import { copy, type Language, type Page } from '../site';

interface ProjectText {
  category: string;
  summary: string;
  linkText: string;
}

export interface Project {
  title: string;
  featured?: boolean;
  artwork?: { image: string; width: number; height: number; fit?: 'contain' };
  destination: { page: Page } | { url: string };
  text: Record<Language, ProjectText>;
}

export const joinitUrl = 'https://joinit.z16.web.core.windows.net/';
export const joinitArtwork = { image: 'images/joinit.webp', width: 1280, height: 800 };
export const calendarUrl = 'https://periclitor.github.io/conelknous-x-mas/';
export const calendarArtwork = { image: 'images/julkalendern.webp', width: 1080, height: 394, fit: 'contain' } as const;

export const projects: Project[] = [
  {
    title: copy.sv.nav.calendar,
    featured: true,
    artwork: calendarArtwork,
    destination: { page: 'calendar' },
    text: {
      sv: {
        category: 'Digital julkalender med musik',
        summary: '24 luckor med musik skapad med AI. Varje lucka bjuder på en låt, berättelsen bakom den och en länk för att lyssna på Suno.',
        linkText: 'Läs om julkalendern',
      },
      en: {
        category: 'Digital music Advent calendar',
        summary: '24 doors featuring music made with AI. Each door reveals a song, the story behind it and a link to listen on Suno.',
        linkText: 'Read about the Advent calendar',
      },
    },
  },
  {
    title: 'JoinIt',
    featured: true,
    artwork: joinitArtwork,
    destination: { page: 'joinit' },
    text: {
      sv: {
        category: copy.sv.projectCase,
        summary: 'Automatiska utskick och enkla ja- eller nej-svar för återkommande aktiviteter.',
        linkText: 'Läs om JoinIt',
      },
      en: {
        category: copy.en.projectCase,
        summary: 'Automatic emails and simple yes-or-no responses for recurring activities.',
        linkText: 'Read about JoinIt',
      },
    },
  },
];
