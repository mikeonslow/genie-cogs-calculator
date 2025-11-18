This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on GitHub Pages

This project is configured for static export and automatic deployment to GitHub Pages.

### Setup Instructions

1. **Push your code to GitHub** if you haven't already:
   ```bash
   git add .
   git commit -m "Configure for GitHub Pages"
   git push origin master
   ```

2. **Enable GitHub Pages** in your repository:
   - Go to your repository settings on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Build and deployment", select:
     - **Source**: GitHub Actions
   
3. **Automatic Deployment**:
   - Once configured, every push to the `master` branch will automatically build and deploy your site
   - The workflow is defined in `.github/workflows/deploy.yml`

4. **Access Your Site**:
   - Your site will be available at: `https://[your-username].github.io/vcon-gpt-calculator/`

### Manual Build

To build the static site locally:

```bash
npm run build
```

The static files will be generated in the `out/` directory.

### Configuration Notes

- **basePath**: Set to `/vcon-gpt-calculator` in `next.config.ts` to match the GitHub repository name
- **output**: Set to `'export'` for static site generation
- **images.unoptimized**: Set to `true` since GitHub Pages doesn't support Next.js image optimization

If your repository name is different, update the `basePath` in `next.config.ts` accordingly.
