# Vladyslav portfolio

A static portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. It exports to plain files in `/out` and runs on GitHub Pages with no server.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type-checks and writes the site to `/out` |
| `npm run verify` | Checks every page, link and asset in `/out` |
| `npm run preview` | Serves `/out` the way GitHub Pages does |

## Edit your content

All text lives in `src/data`. You don't need to touch the components.

| File | Content |
| --- | --- |
| `profile.ts` | Name, role, tagline, availability, CV, photos, location, languages, statistics |
| `about.ts` | Introduction, career background, interests |
| `experience.ts` | Jobs |
| `projects.ts` | Projects. Each entry gets its own page at `/projects/<slug>/` |
| `app-work.ts` | Mobile apps listed by year on `/projects`. Set `nda: true` to mark one as under NDA |
| `skills.ts` | Skill groups |
| `certificates.ts` | Education and certificates |
| `socials.ts` | Email, LinkedIn, GitHub |

### Placeholders

Details that still have to be written look like this:

```ts
achievements: [todo("A result you can measure")],
```

Replace the whole `todo(...)` with your own text in quotes. To hide everything unwritten on the live site, set `showPlaceholders: false` in `profile.ts`.

### Images and CV

- Portrait and city photo: replace `portrait.webp` and `riga.webp` in `public/images`. If the size changes, update `width` and `height` in `profile.ts`. The portrait is shown as a square, so use a square image with you in the center.
- Screenshots: put them in `public/images/projects` and list them under `screenshots` in `projects.ts`.
- Certificates: put images in `public/images/certificates` and set `image` in `certificates.ts`.
- CV: `cv` in `profile.ts` is the link behind the "Download CV" button. Anyone with the link must be able to view the document.
- Social preview: replace `public/og.png` (1200 x 630).

Compress images before adding them. GitHub Pages serves them exactly as they are.

## Deploy to GitHub Pages

1. Create a GitHub repository. Its name decides the address:
   - `username.github.io` is served at `https://username.github.io/`
   - any other name, such as `portfolio`, is served at `https://username.github.io/portfolio/`
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**. Do this before the first push, or the first run fails.
3. Push the code to `main`:

   ```bash
   git init -b main
   git add .
   git commit -m "Add portfolio"
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

4. Follow the run in the **Actions** tab. The address appears on the deploy job when it finishes.

Every later push to `main` deploys again. On the free GitHub plan, Pages needs a public repository.

### Base path

The workflow reads the repository name and sets the base path, so nothing needs changing. To override it, add a variable named `REPOSITORY_NAME` under **Settings > Secrets and variables > Actions > Variables**.

To test a repository path on your computer:

```bash
REPOSITORY_NAME=portfolio REPOSITORY_OWNER=username npm run build
REPOSITORY_NAME=portfolio REPOSITORY_OWNER=username npm run verify
REPOSITORY_NAME=portfolio npm run preview
```

In components, `next/link` adds the base path by itself. For files in `public`, use `asset("/images/...")` from `src/lib/site.ts`.

## Use your own domain

1. Under **Settings > Secrets and variables > Actions > Variables**, add `CUSTOM_DOMAIN` with your domain, such as `example.com`. This makes the site build for the root path.
2. Add DNS records at your domain provider:
   - For a subdomain such as `www.example.com`: a `CNAME` record pointing to `username.github.io`.
   - For a root domain such as `example.com`: four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
3. In **Settings > Pages**, enter the domain under **Custom domain** and save.
4. Run the workflow again from the **Actions** tab.
5. When the DNS check passes, turn on **Enforce HTTPS**. DNS changes can take up to a day.

You don't need a `CNAME` file: GitHub ignores it when a site is deployed with Actions.

To go back to the `github.io` address, delete the variable, remove the domain in **Settings > Pages** and run the workflow again.
