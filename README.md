# kadan.live

My personal site. It has a home page with a bit about me and a projects page with things I've built.

Built with Next.js (App Router), React, MUI and Carbon icons. It's exported as a fully static site, with every page prerendered to HTML at build time.

## Running it

You'll need Node and Yarn.

```sh
yarn install
yarn dev
```

Then open http://localhost:3000.

## Other commands

- `yarn build` builds the static site into `out/`
- `yarn preview` serves `out/` at http://localhost:3000 so you can check the build
- `yarn lint` runs ESLint

## Where things live

- `src/app` has the pages, the layout, the sitemap and robots routes, and the link preview image
- `src/components` has the UI pieces (navbar, footer, intro, about, project cards)
- `src/data` has the project list and social links, so content changes usually only touch these files
- `src/theme.ts` has the MUI theme (colors, fonts)
- `src/site.ts` has the site URL, name and description used for SEO
- `public` has the favicons and web manifest

## Deploying

The site is a static export, so there's no server to run. `yarn build` writes everything to `out/`. Copy that folder to the server and point nginx (or any static host) at it. Pages come out as `index.html` and `projects.html`, so nginx needs `try_files $uri $uri.html $uri/ =404;` to serve `/projects`.
