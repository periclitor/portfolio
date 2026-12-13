export const firstName = "Mattias";
export const surname = "Hästbacka";
export const name = `${firstName} ${surname}`;

export const routes = {
  sv: {
    home: "",
    projects: "projekt",
    music: "musik",
    graphics: "grafik",
    contact: "kontakt",
    joinit: "projekt/joinit",
    calendar: "projekt/julkalendern-2025",
  },
  en: {
    home: "en",
    projects: "en/projects",
    music: "en/music",
    graphics: "en/graphics",
    contact: "en/contact",
    joinit: "en/projects/joinit",
    calendar: "en/projects/advent-calendar-2025",
  },
} as const;

export type Language = keyof typeof routes;
export type Page = keyof typeof routes.sv;

export function asset(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

export function href(language: Language, page: Page) {
  const path = routes[language][page];
  return path ? asset(`${path}/`) : asset("");
}

export const copy = {
  sv: {
    nav: {
      home: "Start",
      projects: "Projekt",
      music: "Musik",
      graphics: "Grafik",
      contact: "Kontakt",
      joinit: "JoinIt",
      calendar: "Julkalendern 2025",
    },
    skip: "Till innehållet",
    navigation: "Huvudmeny",
    language: "Språk",
    portfolio: "Portfolio",
    contactIntro: "Hör gärna av dig om mina projekt, min musik eller min grafik.",
    contactEmail: "E-post",
    draft: "Presentation · utkast",
    bio: "Jag samlar mina webbprojekt, min musik och min grafik här. Här är ett urval av det jag har gjort.",
    projectJump: "Till projekten",
    selected: "Utvalda projekt",
    allProjects: "Alla projekt",
    projectCase: "Projektcase",
    joinitIntro:
      "JoinIt samlar anmälningar, svar och kommentarer för föreningar och grupper som ordnar återkommande aktiviteter.",
    joinitContext: "Inför varje tillfälle",
    joinitProblem:
      "JoinIt skickar automatiskt ett mejl till medlemmarna i aktivitetsserien inför varje tillfälle. De kan svara ja eller nej på den kommande aktiviteten.",
    joinitFocus: "Vilka kommer?",
    joinitGoal:
      "När deltagarna svarar kan de samtidigt se vilka och hur många som kommer.",
    joinitVisit: "Öppna JoinIt",
    joinitImageAlt:
      "JoinIts publika startsida med en introduktion till anmälningssystemet och en länk för att logga in.",
    calendarIntro:
      "En musikalisk julkalender från @conelknous med 24 luckor och en bonuslåt.",
    calendarMusic: "Bakom luckorna",
    calendarMusicText:
      "Varje lucka bjuder på en låt skapad med AI, en kort berättelse om bakgrunden och en länk för att lyssna på Suno.",
    calendarArchive: "Alla luckor på ett ställe",
    calendarArchiveText:
      "Webbsidan samlar luckorna i datumordning och länkar till de ursprungliga Facebook-inläggen.",
    calendarVisit: "Öppna julkalendern",
    calendarImageAlt:
      "Julkalenderns röda toppbild med julbelysning, järnek och namnet @conelknous.",
    back: "Till alla projekt",
    musicIntro:
      "Musik jag har släppt som Kone L, med det senaste först. Alla låtar har ett syfte och en berättelse bakom sig, även om det inte alltid är uppenbart.",
    musicEmpty: "Inga släpp tillagda ännu.",
    spotifyArtist: "Kone L på Spotify",
    spotify: "Öppna på Spotify",
    graphicsIntro: "Grafik för tryck och ett urval av mina Canva-designer.",
    football: "Vasa IFK 1900",
    footballDescription:
      "Mitt bidrag var grafiken som trycktes på huvtröjor och t-shirts. Fotbollslaget tog emot beställningar på plaggen i början av 2026.",
    footballGarmentsCaption: "Tröjorna med det färdiga trycket",
    footballDesignCaption: "Motivet i låg upplösning",
    graphicsPending: "Bilder läggs till när urvalet är klart.",
    canva: "Canva-designer",
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      music: "Music",
      graphics: "Graphics",
      contact: "Contact",
      joinit: "JoinIt",
      calendar: "Julkalendern 2025",
    },
    skip: "Skip to content",
    navigation: "Main navigation",
    language: "Language",
    portfolio: "Portfolio",
    contactIntro: "Feel free to get in touch about my projects, music or graphics.",
    contactEmail: "Email",
    draft: "About me · draft",
    bio: "I use this site to collect my web projects, music and graphics. Here’s a selection of things I’ve made.",
    projectJump: "See the projects",
    selected: "Selected projects",
    allProjects: "All projects",
    projectCase: "Project case study",
    joinitIntro:
      "JoinIt brings sign-ups, responses and comments together for clubs and groups that organise recurring activities.",
    joinitContext: "Before each session",
    joinitProblem:
      "JoinIt automatically emails members before each session in the series. They can respond yes or no for the upcoming activity.",
    joinitFocus: "Who’s coming?",
    joinitGoal:
      "When participants respond, they can see who’s coming and how many people plan to attend.",
    joinitVisit: "Open JoinIt",
    joinitImageAlt:
      "JoinIt’s public homepage with an introduction to the sign-up system and a link to log in.",
    calendarIntro:
      "A musical Advent calendar from @conelknous with 24 doors and a bonus track.",
    calendarMusic: "Behind the doors",
    calendarMusicText:
      "Each door reveals a song made with AI, a short story about its background and a link to listen on Suno.",
    calendarArchive: "All the doors in one place",
    calendarArchiveText:
      "The site brings the doors together in date order and links to the original Facebook posts.",
    calendarVisit: "Open the Advent calendar",
    calendarImageAlt:
      "The calendar’s red banner with Christmas lights, holly and the name @conelknous.",
    back: "Back to all projects",
    musicIntro:
      "Music I’ve released as Kone L, starting with the latest. All songs have a purpose and a story behind them, even if it’s not always obvious.",
    musicEmpty: "No releases added yet.",
    spotifyArtist: "Kone L on Spotify",
    spotify: "Open on Spotify",
    graphicsIntro: "Print graphics and a selection of my Canva designs.",
    football: "Vasa IFK 1900",
    footballDescription:
      "My contribution was the artwork printed on hoodies and T-shirts. The football team took orders for the garments in early 2026.",
    footballGarmentsCaption: "The hoodies with the finished print",
    footballDesignCaption: "Low-resolution preview of the artwork",
    graphicsPending: "Images will be added once they’re selected.",
    canva: "Canva designs",
  },
} as const;
