# DANBI KIM — Website V1.0 Foundation

Personal website and portfolio. Next.js App Router, TypeScript, plain CSS design tokens. Korean and Chinese interface routes: /ko and /zh. Home, About, Stories, Works, Lab, Contact.

## Local development
Requires Node.js 20.9+.
```sh
npm install
npm run dev
npm run typecheck
npm run build
```

## Architecture
- app/[locale]/layout.tsx: persistent site shell
- components/SiteShell.tsx: shared header, navigation, language switcher and footer
- components/Content.tsx: shared page and content patterns
- lib/content.ts: localized UI and typed content records
- app/globals.css: centralized visual hierarchy and responsive tokens

Only published entries are displayed. Initial content is deliberately empty pending approval. Chinese copy is provisional. No personal contact details, CVs or private work files are included. CMS, auth, database, final branding and hosting are later stages. Deploy by importing this repository into Vercel as a Next.js project. Verify production build and desktop/mobile navigation before launch.
