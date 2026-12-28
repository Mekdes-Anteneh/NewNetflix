# Netflix Clone

A responsive Netflix-inspired frontend built with React and Vite. The catalog
uses local image assets and works without an API key or backend.

## Run locally

Install Node.js, then run these commands from this project directory:

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Preview the production build locally
with `npm run preview` before deploying it.

## Deploy

For Netlify, Vercel, or another static host, configure:

- Build command: `npm run build`
- Publish/output directory: `dist`

The relative asset base also supports deployment under a subpath. No server
environment variables are required. The site is a frontend-only demo; playback,
accounts, and remote catalog data are not connected to a service.
