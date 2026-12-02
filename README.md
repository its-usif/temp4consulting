# Temp 4 Consulting LLP

The production website for Temp 4 Consulting, an Air Traffic Management consultancy supporting operational, human-factors and safety-led change.

## Local development

Requirements: Node.js 22 and npm.

```bash
npm ci
npm run dev
```

The site is a Vite/React single-page application. Run all production checks with:

```bash
npm run check
```

## Deployment

The included `netlify.toml` defines the production build, SPA route fallback, asset caching and security headers. In Netlify:

1. Create or reconnect a site to this repository.
2. Confirm the publish directory is `dist` and the build command is `npm run build`.
3. Add both `temp4consulting.com` and `www.temp4consulting.com` as custom domains.
4. Update DNS to the values Netlify displays, then wait for Netlify to issue certificates for both hostnames.

The contact form uses EmailJS. Its service, template and public browser key are configured in `src/pages/Contact.tsx`; the EmailJS dashboard must allow the production domain.
