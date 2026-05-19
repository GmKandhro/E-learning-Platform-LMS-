# Teacher Dashboard Fixes

This is a Next.js project configured for easy deployment to Vercel.

## Local Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Run development server:
   ```bash
   pnpm dev
   ```
3. Build locally:
   ```bash
   pnpm build
   ```

## Vercel Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repo in Vercel.
3. Vercel will automatically detect Next.js and run the build.
4. If you use environment variables, add them in the Vercel dashboard under "Project Settings > Environment Variables".

## Recommended Vercel Settings

- Build command: `pnpm vercel-build`
- Install command: `pnpm install`
- Output directory: leave blank for Next.js
- Node version: `>=20.0.0`

## Notes

- `next.config.mjs` is configured with `output: 'standalone'` and `images.unoptimized: true` for compatibility.
- If you want to deploy from the CLI, install Vercel CLI and run:
  ```bash
  pnpm add -D vercel
  pnpm vercel --prod
  ```
