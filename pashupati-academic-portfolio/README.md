# Pashupati Baniya — Academic Portfolio

A dark, responsive academic portfolio built with Next.js App Router, TypeScript, and custom CSS.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build check

```bash
npm run build
```

## Pages

Home, About, Research, Publications, Teaching, Service and Contact are under `app/`. Lists are in `data/`.

## Before publishing

- Check the Google Scholar metrics and each publication against its DOI page.
- Publications are in `data/publications.ts`; other details are in `data/profile.ts`.
- On a custom domain, set the `NEXT_PUBLIC_SITE_URL` environment variable (for example `https://yourdomain.com`).

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Import the repository at https://vercel.com/new.
3. Keep the detected Next.js settings and deploy.
4. Add your personal domain in Vercel Project Settings → Domains.
5. Configure the DNS records shown by Vercel at your domain registrar.
