# DHEERAJ — THE GRAND LINE

An immersive One Piece-inspired interactive developer portfolio web application built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Three.js.

## Architecture & Destinations

| Island | Portfolio Purpose | Route |
|---|---|---|
| East Blue | Opening Cinematic & Introduction | `/` |
| Going Merry | About & Origin Story | `/about` |
| Water 7 | Expertise, Skills & 6 Service Specs | `/expertise`, `/services`, `/services/[slug]` |
| Enies Lobby | 12-Project Archive & Mission Briefs | `/work`, `/portfolio`, `/work/[slug]` |
| Sabaody Archipelago | Career Timeline & Crew Testimonials | `/experience`, `/testimonials` |
| Ohara | Education (BSc UX Design & Dev) | `/education` |
| Whole Cake Island | Searchable Interactive FAQ | `/faq` |
| Laugh Tale | Contact Form, Map & Direct Channels | `/contact` |
| Regional SEO | Bengaluru & India Freelance Pages | `/freelance-web-developer-bangalore`, `/freelance-web-developer-india` |

## Contact Form Backend Configuration

The `/api/contact` endpoint validates all fields (`name`, `email`, `phone`, `service`, `message`) and routes submissions through:
1. `RESEND_API_KEY` (Resend Email API) when configured.
2. `CONTACT_WEBHOOK_URL` when configured.
3. Persistent local `data/messages.jsonl` fallback on writable Node servers.

Copy `.env.example` to `.env.local` to configure credentials for production deployment.

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run start
```
