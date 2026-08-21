# TES Production-Stack Upgrade Decision

**Decision date:** 21 August 2026  
**Scope:** Add missing quality, browser-test, and motion capabilities without replacing the active production architecture.

## Architecture decision

TES will retain its working **React 19 + TypeScript + Vite + Express + tRPC + Drizzle + MySQL** architecture. Replacing it with Next.js, PostgreSQL, Prisma, Vercel, or a separate CDN would be a platform migration rather than a missing-feature upgrade and is not justified by the current production needs.

The implementation batch will add ESLint as a static-quality gate, Playwright browser journeys for the public enquiry/project/model paths, and a scoped GSAP layer only where it improves the existing engineering narrative while respecting `prefers-reduced-motion`. The current controlled public registry, S3-compatible managed storage, security headers, SEO fallback, Umami analytics wiring, and 3D viewer remain unchanged.

## External configuration boundary

Transactional email delivery requires a provider account and a verified sender domain. The code may be prepared after the delivery provider and credentials are supplied, but no email service, domain, hosting, DNS, or backup workflow will be claimed as configured before that external setup exists.

## Acceptance criteria

| Upgrade              | Acceptance criterion                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| ESLint               | A repository lint script completes successfully and catches TypeScript/React quality issues.                              |
| Playwright           | Browser coverage verifies the homepage quote CTA, public project navigation, and a 3D fallback or load path.              |
| GSAP                 | Motion is limited to a documented engineering-storytelling section and does not run when reduced motion is requested.     |
| Enquiry notification | A validated message-only enquiry triggers a configured owner delivery path only after provider credentials are available. |
| Operational handoff  | External-domain, hosting, and backup responsibilities are documented without overstating implementation.                  |
