# Mattias Hästbacka · Portfolio

En statisk Astro-sida på svenska och engelska. Använd Node.js 22.23.4 eller senare.

## Kör lokalt

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Öppna `http://localhost:4321/portfolio/` för utveckling eller förhandsvisning. Kör en av servrarna i taget. Den engelska startsidan finns på `/portfolio/en/`.

## Lägg till innehåll

- **Projekt** – lägg till projekt och deras svenska och engelska korttexter i `src/content/projects.ts`. Alla poster visas på projektsidan. Sätt `featured: true` för att också visa ett projekt på startsidan. JoinIt och Julkalendern 2025 använder samma sidmall i `src/components/ProjectCase.astro`. Casetexterna finns i `src/site.ts`.
- **Musik** – listan bygger på Kone L:s Spotify-profil och uppdateras i `src/content/releases.ts`. Lägg ett objekt per släpp med `title`, `date` (ÅÅÅÅ-MM-DD), `cover` och `spotifyUrl`. Lägg omslaget i `public/images/music/`. Nyast visas först. För en kort text under titeln, lägg till `description: { sv: 'Svensk text', en: 'English text' }` i objektet.
- **Grafik** – tröjbilden och fotbollsmotivets förhandsvisning anges i `src/content/graphics.ts`. Det statiska bygget använder de nedskalade bilderna i `public/images/`. Originalen ligger lokalt i `graphics-originals/`. Lägg övriga arbeten i `canvaDesigns` med `image`, `title` och `alt`. Ange titel och alt-text på svenska och engelska.
- **Bilder** – lägg filerna i `public/images/` och skriv exempelvis `images/omslag.webp` i innehållsfilen. Sidan lägger automatiskt till `/portfolio/`.
- **Kontakt** – kontaktuppgifterna för båda språken finns i `src/content/contact.ts`. Ange en publik e-postadress i `email` för att visa en e-postlänk.

## GitHub Pages

`astro.config.mjs` anger `https://periclitor.github.io` och basvägen `/portfolio`. Det statiska bygget hamnar i `dist/`, vars innehåll kan publiceras som Pages-artefakt när sidan är klar.
