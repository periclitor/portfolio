export const spotifyArtist =
  "https://open.spotify.com/artist/23opIFsjnASwAAqHMJf078";

export interface Release {
  title: string;
  date: string;
  cover: string;
  spotifyUrl: string;
  description?: { sv: string; en: string };
}

export const releases: Release[] = [
  {
    title: "All in or nothing",
    date: "2026-07-24",
    cover: "images/music/all-in-or-nothing.jpg",
    spotifyUrl: "https://open.spotify.com/album/1wMcsFDG6tybSu2mVlopi4",
    description: {
      sv: "All in or nothing är en låt jag gjorde åt ena pojkens fotbollslag. Låten handlar om att ge allt eller inget och att kämpa för sitt lag.",
      en: "All in or nothing is a song I made for my son's football team. The song is about giving everything or nothing and fighting for your team.",
    },
  },
  {
    title: "Welcome to the fuck world",
    date: "2026-07-08",
    cover: "images/music/welcome-to-the-fuck-world.jpg",
    spotifyUrl: "https://open.spotify.com/album/0TrD6lgx1wlCEOatMt799t",
    description: {
      sv: "Welcome to the fuck world är en låt som handlar om att världen är fucked up och att man inte kan göra något åt det.",
      en: "Welcome to the fuck world is a song about how the world is fucked up and that you can't do anything about it.",
    },
  },
  {
    title: "Come to Finland",
    date: "2026-06-24",
    cover: "images/music/come-to-finland.jpg",
    spotifyUrl: "https://open.spotify.com/album/36NSPdtwdKyo0p1bg4GStA",
    description: {
      sv: "Come to Finland är en ironisk låt som handlar om att komma till Finland när det är för varm i europa på sommaren.",
      en: "Come to Finland is an ironic song about coming to Finland when it's too hot in Europe during the summer.",
    },
  },
  {
    title: "Nanna Said",
    date: "2026-06-07",
    cover: "images/music/nanna-said.jpg",
    spotifyUrl: "https://open.spotify.com/album/4mA4OgqqpGWUNkiiSFAUD1",
    description: {
      sv: "Nanna Said är min fösta låt på Spotify och handlar om min äldsta sons lärarinna Nanna. Han hade henne när han gick ut sexan. Låten handlar egenligen om vem som helst som har haft henne genom åren. Man kanske inte förstod allt då, men senare har man förstått vad hon menade. Låten har publicerats med hennes tillstånd som en hyllning till en henne.",
      en: "Nanna Said is my first song on Spotify and is about my oldest son's teacher Nanna. He had her when he finished sixth grade. The song is really about anyone who has had her over the years. You may not have understood everything back then, but later you understood what she meant. The song has been published with her permission as a tribute to her.",
    },
  },
];
