# kadan.live

My personal site. It has a home page with a bit about me and a projects page with things I've built.

Built with Next.js (App Router), React, MUI and Carbon icons. Every page is prerendered at build time.

## Running it

You'll need Node and Yarn.

```sh
yarn install
yarn dev
```

Then open http://localhost:3000.

## Other commands

- `yarn build` makes a production build
- `yarn start` serves that build on port 3000
- `yarn lint` runs ESLint

## Where things live

- `src/app` has the pages, the layout, and the sitemap, robots and preview image routes
- `src/components` has the UI pieces (navbar, footer, intro, about, project cards)
- `src/data` has the project list and social links, so content changes usually only touch these files
- `src/theme.ts` has the MUI theme (colors, fonts)
- `src/site.ts` has the site URL, name and description used for SEO
- `public` has the favicons and web manifest

## Deploying

Run `yarn build`, then `yarn start` on the server and put nginx (or any reverse proxy) in front of it.
