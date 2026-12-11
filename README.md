# SyntaxAutomate Website

The public website for [syntaxautomate.com](https://syntaxautomate.com). SyntaxAutomate builds AI agents, RAG systems, workflow automation, full stack software and data pipelines for businesses that want manual work gone.

## Stack

- Vite + React + TypeScript
- Three.js through React Three Fiber and drei for the live 3D hero
- GSAP ScrollTrigger for scroll reveals, counters and hero parallax
- Plain CSS design system, no framework lock in
- Static output. Host it anywhere that serves files.

## The 3D idea

The hero is an "automation core": a glowing icosahedron with three orbit rings carrying agent nodes, a particle field and floating shards. It reacts to the mouse, and the camera moves closer as the visitor scrolls. Inspiration came from award level 3D sites that give 3D one clear job: Lusion and Oryzo for a single hero object with weight, Igloo Inc and Shopify Editions for scroll driven cameras, Hubtown for a 3D hero that dignifies a B2B brand, and Bruno Simon for letting the visitor steer.

Performance guardrails are built in: capped pixel ratio, fewer particles on mobile, and a reduced motion mode that stills the scene for visitors who ask for it.

## Page structure

The page follows the structure that converts for AI service businesses: outcome first hero with one primary call to action, the problem in the buyer words, five services written as outcomes, selected work with honest proof, the working process, engagement models with clear scope, FAQ, and one repeated call to action (book a discovery call).

Contact details live in one file: `src/config.ts`. Change the email, WhatsApp number or links there and the whole site follows.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The build output lands in `dist/`.

## Deploy options

The site is static, so any of these work:

1. **Railway Websites** (recommended). Static sites run free on the Railway CDN with custom domains and instant rollbacks. Connect this repo, set the build command to `npm run build` and the output directory to `dist`, then add the custom domain.
2. **Vercel or Netlify.** Import the repo, framework preset Vite, build `npm run build`, output `dist`.
3. **Spaceship hosting.** Upload the contents of `dist/` to the web root.

### Custom domain at Spaceship

DNS for syntaxautomate.com lives at Spaceship (launch1.spaceship.net, launch2.spaceship.net). Add the records your host gives you for the apex and `www`, keep the existing mail records (MX, SPF, DKIM, DMARC) untouched, and wait for verification before announcing the launch.

## Before launch checklist

- Confirm the `hello@syntaxautomate.com` mailbox exists in Spacemail, or change `email` in `src/config.ts`.
- Confirm the WhatsApp number in `src/config.ts` is the business line you want public.
- Review engagement model timelines and add starting prices when ready.
- Replace `public/og.svg` with a PNG export if a social platform refuses SVG previews.
- Submit the sitemap in Google Search Console after DNS verifies.

## Owner

Adeel Ahmed Khan. Senior AI and full stack engineer, Karachi, working worldwide.
LinkedIn: https://www.linkedin.com/in/adeelahmedk4
GitHub: https://github.com/AdeelAhmedKhan
