# PennyATS website

An independently deployable, static public website for PennyATS. The site uses HTML and CSS, with no live ATS database or client-side credentials.

## Local preview

From this repository, run `npm run start` and open `http://127.0.0.1:4173/`. Set `PORT` to use another port. Run `npm run check` to check local links, images, page metadata, and the supplied design references. The preview server binds to your computer only and needs no npm dependencies.

## Pages

Home, features, use cases, why PennyATS, security and trust, roadmap, documentation, get started, implementation and support, and long-term support.

## Content rules

- The [PennyATS README](https://github.com/PennyATS/PennyATS#what-works-today), [roadmap](https://github.com/PennyATS/PennyATS/blob/main/ROADMAP.md), and product docs are the source of truth for features and status.
- The hosted demo is not live yet. The homepage links to the demo setup guide instead of claiming it is available.
- Screenshots in `public/product` are copied from the product repository's synthetic-data `docs/media` directory.
- The 11 files in `public/design-references` are supplied visual references. They are not displayed as PennyATS product imagery.
- Images 12 and later were used for content research, not copied into the site.
- The hosted setup guide describes the current Render blueprint test coverage and pending clean-account run. The site does not claim certifications, managed support, or planned features as shipped.

## Design direction

The homepage direction began in the user's [PennyATS Website Paper file](https://app.paper.design/file/01M8PRB2TP2KGJXHY8AP02K5MC/p-1-0). It uses PennyATS's dark green, real product media, and restrained interaction.

I reviewed [Superdesign Skill](https://github.com/superdesigndev/superdesign-skill). Its current workflow requires installing its skill and CLI and signing in to Superdesign. Paper was already available in this session and the named file was empty, so it was the direct way to establish the first design. Superdesign can still be evaluated for later iterations after its login and credit availability are confirmed.

## Before a public deployment

Choose a production domain and host, then add canonical metadata, a sitemap, and an optimized social image. Run a final check of external documentation links and current product claims against the product release.

## Tracking

Website [foundation issue #2](https://github.com/PennyATS/website/issues/2) and [site completion issue #4](https://github.com/PennyATS/website/issues/4) are on the PennyATS roadmap board in **In Progress**. The implementation is proposed in [PR #3](https://github.com/PennyATS/website/pull/3).
