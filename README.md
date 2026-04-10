# Mohamed Chaari — Portfolio

Production-ready personal portfolio built with Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, Framer Motion, Contentlayer2 MDX content, and a Resend-powered contact API.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment file:
   ```bash
   cp .env.example .env.local
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Add a project

1. Copy `content/projects/_template.mdx`.
2. Rename to `content/projects/your-project-slug.mdx`.
3. Fill frontmatter fields and body content.
4. Save file — it is picked up automatically for both the home project cards and dynamic `/projects/[slug]` page.

## Environment variables

| Variable         | Required | Description                           |
| ---------------- | -------- | ------------------------------------- |
| `RESEND_API_KEY` | Yes      | API key used by `/api/contact` route. |
| `CONTACT_EMAIL`  | Yes      | Recipient email for contact form.     |

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import project in Vercel.
3. Configure `RESEND_API_KEY` and `CONTACT_EMAIL` in Vercel project settings.
4. Deploy. `vercel.json` is already configured for Next.js.

## Validation

Run:

```bash
npm run lint
npm run typecheck
npm run build
```
