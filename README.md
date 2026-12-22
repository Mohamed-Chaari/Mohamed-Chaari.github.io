# Mohamed Chaari, portfolio

My portfolio site: <https://mohamed-chaari.github.io>. It is a static Next.js site on GitHub Pages.

## Run it

You need Node 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The page updates when you save a file.

## Edit the content

All text is in `src/data/`. You do not need to touch the components.

| I want to change                 | File                                                                        |
| -------------------------------- | --------------------------------------------------------------------------- |
| Name, intro, availability, links | `src/data/profile.ts`                                                       |
| Projects and project pages       | `src/data/projects.ts`                                                      |
| Experience and education         | `src/data/experience.ts`                                                    |
| Skills and languages             | `src/data/skills.ts`                                                        |
| Certifications and their links   | `src/data/certifications.ts`                                                |
| CV                               | Replace `public/cv.pdf`                                                     |
| Photo                            | Replace `public/photo.webp` (700x800) and `public/photo-280.webp` (280x320) |
| Colours                          | Top of `src/app/globals.css`                                                |

Two rules for the data files:

- Keep the quotes and the comma: `title: 'GoalFlow',`
- Inside the text, write `’` and not `'`. A straight quote ends the text.

### Add a project

1. Open `src/data/projects.ts` and copy an existing block, from `{` to `},`.
2. Change `slug`. It becomes the address: `slug: 'my-project'` gives `/projects/my-project`.
3. Change the other texts. Leave out `page` if you only want a card on the home page.
4. The home page, the project page and the sitemap update by themselves.

### Add a screenshot

Put two WebP files in `public/projects/`: `name.webp` (1280 px wide) and `name-640.webp`
(640 px wide). Then add `file: 'name'` with an `alt` text in the `screenshots` list.

`public/og-image.png` is the picture shown when someone shares the link. It is a normal image
(1200 x 630), so its text does not follow `profile.ts`.

## Check before you deploy

```bash
npm run lint
npm run typecheck
npm run build
```

If you made a typo in a data file, one of these commands shows the file and the line.

## Deploy

Every push to `main` deploys the site. `.github/workflows/deploy.yml` builds it and publishes the
`out/` folder. It takes a few minutes, and you can follow it in the **Actions** tab on GitHub.
Other branches are never deployed.

In the repository settings, **Pages > Source** must be **GitHub Actions**.

## Folders

```
src/data/        the text of the site
src/app/         pages, colours, icons, sitemap, robots.txt, 404
src/components/  small building blocks (home/ and project/)
src/lib/         page metadata and the hero animation
public/          CV, share image, project screenshots
```
