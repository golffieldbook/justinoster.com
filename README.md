# justinoster.com

Personal portfolio and resume site for **Justin Oster** — built with **Astro** and **Tailwind CSS** as a subtler sister brand to **Golf Field Book** (`golffieldbook.com`).

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Updating Content

All portfolio copy, links, social handles, project cards, and experience entries live in one file:
- `src/data/site.ts`

Drop photos and website screenshots into `public/images/` and reference them in `src/data/site.ts`.

## Hosting on GitHub Pages + GoDaddy (`justinoster.com`)

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (the included `.github/workflows/deploy.yml` handles automatic deploys on every push to `main`).
3. In **GoDaddy DNS** for `justinoster.com`, add these records:
   - **4 `A` records** for `@` pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **1 `CNAME` record** for `www` pointing to `<your-github-username>.github.io`
4. Once DNS propagates, return to **Settings → Pages** in GitHub, confirm `justinoster.com` is set (also persisted via `public/CNAME`), and enable **Enforce HTTPS**.
