# WFPedia

[WFPedia](https://wfpedia.com/) is a community library of Warframe farming routes, squad builds and mission strategies. Start with the [guide collection](https://wfpedia.com/blog-home/) or [meet the contributors](https://wfpedia.com/posts/site/contact).

This repository contains the VitePress site, Vue components and Markdown articles. The companion [WFPedia/Media](https://github.com/WFPedia/Media) repository contains images and videos served at `https://cdn.wfpedia.com/`. You can run the site without a local copy of the media.

## Contribute a guide

Edit the Markdown in [docs/posts](docs/posts/) on a branch or fork of **WFPedia/Site** and open a pull request against `main`. For a new screenshot, first submit it to [WFPedia/Media](https://github.com/WFPedia/Media), wait for the file to go live and check its CDN URL. Then use that URL in the article.

Merging to `main` starts [Publish main](https://github.com/WFPedia/Site/actions/workflows/publish.yml). It forwards changed files to the production branch. Hosting then deploys the update separately. A green run confirms synchronization. Check the live URL to verify deployment. Changes under `.github/` stay here. Avoid CI-skip markers in commit messages. If a publish run is missed, a maintainer can run it again on `main`.

## Run locally

Use Node.js 24 and the pnpm version pinned in [package.json](package.json). From the repository root, run the following commands.

```sh
npm install --global pnpm@12.18.0
pnpm install --frozen-lockfile
pnpm dev
```

Follow the local URL printed by VitePress. No accounts, API keys or environment files are needed. To test the production version, run each command in order.

```sh
pnpm build
pnpm run check
pnpm preview
```

The static site is generated in `docs/.vitepress/dist/`. Pagefind creates the full-text index during the production build. Use the preview to test it. An internet connection is needed for remote images, videos and external guides.

## Where to make a change

| Change | Files |
| --- | --- |
| Fix a strategy or add a chapter | [Guide Markdown](docs/posts/) and [chapter navigation](docs/.vitepress/sidebar/) |
| Feature a guide in the directory | The guide’s introductory Markdown file or an [external entry](docs/posts/external/) |
| Adjust the home intro, particles, buttons or statistics | [Home components](docs/components/Home/) and [site colors](docs/.vitepress/theme/user-theme.css) |
| Adjust filtering or the two homepage layouts | [GuideLibrary.vue](docs/components/GuideLibrary.vue), [CustomCard.vue](docs/components/Cards/CustomCard.vue) and [library.css](docs/components/library.css) |
| Customize Guide Collection | [BlogList.vue](docs/.vitepress/theme/BlogList.vue), [BlogItem.vue](docs/.vitepress/theme/BlogItem.vue) and [Sugarat options](docs/.vitepress/blog-theme.ts) |
| Maintain article tools and the community banners | [Theme slots](docs/.vitepress/theme/index.ts) and [Lumen links](docs/.vitepress/data/AsideData.ts) |
| Change navigation, search or site metadata | [VitePress configuration](docs/.vitepress/config.mts) |
| Update community contacts | [Community](docs/community.md) and [credits](docs/posts/site/contact.md) |

## Add a guide

Add a `guide` block to the frontmatter of **one landing page**. The [directory loader](docs/.vitepress/data/guides.data.ts) reads that block for the homepage. Sugarat uses the same file’s title, date, tags, cover and author in Guide Collection. Both views link to the article unless it has a top-level `externalUrl`. The collection also lists community resources without a `guide` block.

```yaml
---
title: Stela Farm Guide
author: Tito
date: 2026-10-18
tags: [Resource Guide]
description: Pick a tileset and coordinate Dante and Khora in Albrecht’s Laboratories.
guide:
  name: Stela Farming
  topic: Farming
  order: 70
  art: stela
  keywords: sanctum anatomica deimos resources
---
```

- Choose `Farming`, `Missions` or `Bosses`. Lower order numbers appear first. Set `guide.recommended: true` to feature a guide on Home. The separate top-level `top` number pins a collection entry.
- Set `hidden: true` on subchapters to leave them out of the collection. Hidden pages remain readable and searchable. Never put private material in this directory.
- Use a small CDN path such as `logos/endo-logo.webp` for art, or choose a built-in symbol from [GuideArt.vue](docs/components/GuideArt.vue). Avoid large animated covers.
- Use `guide.byline` for a shorter credit on the card. Keep the full author list in the article. Add `guide.archived: true` inside the guide block when a method stops working and explain the change on the page.
- For a multi-page guide, add its sidebar in [the sidebar index](docs/.vitepress/sidebar/index.ts). Chapter names become searchable. Preserve URL spelling and case, even on case-insensitive development machines.
- For an outside resource, provide an HTTPS `externalUrl` and confirm that it works while signed out. Credit the original authors and explain who maintains the resource.

## Review and release

Start with a local branch. Include the game version for gameplay changes and screenshots for layout changes. Test a narrow screen, light and dark themes, search and chapter links. Remove private information from screenshots, metadata, URLs and commit author details before sharing. Keep private configuration and deployment credentials out of guide changes.

When upgrading Sugarat, verify the module aliases in the VitePress configuration against the installed theme. Check the collection's pagination, external links, tags and banners, the article share button, image preview, video embeds and the Nolebase reading controls.

Serve the generated directory using clean URLs. The included [Nginx configuration](docker/nginx.conf) resolves extensionless paths and serves the generated 404 page. To preview the container locally, use these commands.

```sh
docker build -t wfpedia-site .
docker run --rm -p 127.0.0.1:8080:80 wfpedia-site
```

The site runs without Git history. VitePress can show commit dates in a Git checkout. A source snapshot or container build uses article dates where available.

## Analytics

[Google Analytics](docs/.vitepress/theme/analytics.mjs) loads after a visitor opts in on the live HTTPS site. It stays off in local builds, third-party previews and embedded editors. The measurement ID is a public client identifier. Keep reporting credentials, API secrets and deployment keys out of the repository. Visitors can change their choice under **About → Privacy Policy**.

The site uses GA4's automatic page views. Keep browser history measurement enabled on the web stream for VitePress navigation. Test both the first page and a route change in GA4 after a release. Avoid adding a second page-view handler.

## Credits

Thanks to the guide authors, testers and community maintainers. WFPedia is an independent fan project. Warframe belongs to Digital Extremes. Respect the rights of the original authors when reusing articles, community artwork and game media.
