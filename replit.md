# Kamini Associates

Premium interior design website for Kamini Yashraj Meshram / Kamini Associates Pvt. Ltd., based in Bhandara, Maharashtra.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, proxied at `/api`)
- `pnpm --filter @workspace/kamini-associates run dev` — run the frontend (Vite, proxied at `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + Framer Motion + shadcn/ui
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/kamini-associates/` — React frontend (all sections: Splash, Navbar, Hero, Gallery, Plans, About, Feedback, Contact, Footer)
- `artifacts/api-server/` — Express API server
- `lib/db/src/schema/` — Drizzle ORM schema (`feedback`, `contact_submissions` tables)
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for API contracts)
- `artifacts/kamini-associates/public/udyam-certificate.pdf` — Udyam Registration Certificate PDF
- `artifacts/kamini-associates/src/assets/` — Logo + hero images

## Architecture decisions

- Contract-first API: OpenAPI spec drives codegen for React Query hooks and Zod schemas
- Feedback section shows seeded default reviews + live DB reviews merged together
- Hero images load behind the splash screen so no layout jump on splash exit
- All animation delays are short (≤0.4s) so content is visible almost immediately on load
- PDF certificate embedded via `<iframe>` in the About section

## Product

- Splash screen with logo animation → hero slideshow with CTA buttons
- Gallery section with portfolio images
- Pricing plans (₹10,000–₹30,000 across Basic / Standard / Premium)
- About page with biography, stats, portfolio links, and Udyam Registration Certificate PDF
- Client feedback section: shows existing reviews + live DB reviews; users can submit new reviews (saved to DB)
- Contact form: saves name, email, phone, message to DB; shows contact details (email, phone, address)
- Footer with business info

## Contact Details

- Email: kaminiymeshram@gmail.com
- Phone: 9881666002
- Address: Plot No 3, Vaishali Nagar, Khat Road, Bhandara, MS 441904

## User preferences

- Keep the dark navy + gold theme throughout
- Splash screen always shows on fresh load
- PDF certificate must stay embedded (not just a download link)

## Gotchas

- Always restart the API server workflow after code changes (it's a build-then-start server)
- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec changes
- Run `pnpm --filter @workspace/db run push` after any schema changes
- Do not hard-code ports — use `PORT` env var (wired by workflows)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
