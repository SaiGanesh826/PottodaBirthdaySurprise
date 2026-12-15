# Pottoda ♡ — Interactive Birthday Surprise Website

A multi-stage, golden-sunset-to-moonlit-twilight interactive birthday surprise built with React, TypeScript, Tailwind CSS, Motion (Framer Motion), and Lucide React.

## Folder Structure

```text
PottodaBirthdaySurprise/
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.ico
│   ├── music/
│   │   └── song.mp3                 # Replace with your dedicated song MP3
│   └── photos/
│       ├── photo1.jpg               # Memory Polaroid 1
│       ├── photo2.jpg               # Memory Polaroid 2
│       ├── photo3.jpg               # Memory Polaroid 3
│       ├── photo4.jpg               # Memory Polaroid 4
│       ├── photo5.jpg               # Memory Polaroid 5
│       ├── photo6.jpg               # Memory Polaroid 6
│       └── friends-together.jpg     # Photo 7 (Dedicated Song Cover & Backdrop)
├── src/
│   ├── assets/
│   │   ├── sunset-welcome.jpg
│   │   ├── kitten-gift.jpg
│   │   ├── kitten-envelope.jpg
│   │   └── final-sunset.jpg
│   ├── components/
│   │   ├── surprise/
│   │   │   ├── Balloon.tsx
│   │   │   ├── BirthdayJourney.tsx
│   │   │   ├── Effects.tsx
│   │   │   ├── MemoryGallery.tsx
│   │   │   └── MusicPlayer.tsx
│   │   └── ui/                      # Reusable shadcn/ui primitives
│   ├── data/
│   │   └── birthday.ts              # Recipient details, letter, memories & song config
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-sound-effects.ts     # Web Audio API pop/chime/paper SFX + music box
│   ├── lib/
│   └── routes/
│       ├── __root.tsx
│       └── index.tsx
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Quick Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Replace the 7 placeholder images in `public/photos/` (`photo1.jpg` through `photo6.jpg` and `friends-together.jpg`) with your real friendship photos.
3. Place your chosen MP3 track at `public/music/song.mp3`.
4. Start the development server:
   ```bash
   npm run dev
   ```
