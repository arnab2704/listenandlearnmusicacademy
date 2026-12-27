# Listen And Learn Music Academy

A responsive Next.js website for music classes, with an interactive instrument spotlight, animated transitions, class filters, learning options and WhatsApp enrolment.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to verify the production build and `npm start` to serve it.

## Deploy on Vercel

1. Push this folder to a Git repository.
2. Import the repository into Vercel. If the repository contains other projects, set the Root Directory to `listen-and-learn`.
3. Select the Next.js framework preset and deploy. No environment variables are required.

## Content

Course descriptions, learning options and the WhatsApp number are in `app/page.tsx`. The enquiry form opens WhatsApp with a prefilled message. Update the number in both the WhatsApp links and the telephone link when needed.

The early-bird offer is displayed as supplied in the poster. Confirm its availability and update or remove it when the promotion ends. The academy section directs visitors to enquire about exam facilities.

Styling and responsive layouts are in `app/globals.css`. The spotlight and class photographs are in `public/spotlight-guitar-studio.webp` and `public/course-*.webp`. The site respects the device's reduced-motion preference.
