# Mohamed Chaari — Portfolio

Production-ready personal portfolio built with Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, Framer Motion, Contentlayer2 MDX content, and a Web3Forms-powered contact form.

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

| Variable                    | Required | Description                      |
| --------------------------- | -------- | -------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Yes      | Public key used by contact form. |

## Deploy to GitHub Pages

1. In the repository settings, set **Pages → Source** to **GitHub Actions**.
2. Add repository secret `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Push to `main`.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys the static `out/` export.

## Validation

Run:

```bash
npm run lint
npm run typecheck
npm run build
```
