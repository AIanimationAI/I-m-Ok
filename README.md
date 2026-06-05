# Ani Beseder MVP

Mobile-first PWA-style MVP for a simple care-circle check-in flow.

## What is included

- Warm landing page in English, Hebrew, Russian, Arabic, and French
- Care button screen with large accessible actions
- Urgent confirmation flow for "I need help"
- Child-friendly visual mode
- Family dashboard with latest status and response states
- Event history timeline
- Local account profile and care circle contacts
- Export contacts as `.vcf` for phone book import
- WhatsApp, Telegram, and native share handoff with a prepared message
- LocalStorage data layer designed so Supabase/Firebase can replace it later
- PWA basics: manifest, app icon placeholder, service worker

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The build step inlines the production assets into `dist/index.html` so the demo can also be opened directly from a local file.
