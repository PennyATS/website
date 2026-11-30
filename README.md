# PennyATS website

An independently deployable, static first pass of the PennyATS public homepage. The site uses HTML and CSS only, so it can be served from any static host without a live ATS database or client-side credentials.

## Local preview

From this repository, run `python -m http.server 8080` and open `http://localhost:8080`.

## Content rules

- The [PennyATS README](https://github.com/PennyATS/PennyATS#what-works-today), [roadmap](https://github.com/PennyATS/PennyATS/blob/main/ROADMAP.md), and product docs are the source of truth for features and status.
- The hosted demo is not live yet. The homepage links to the demo setup guide instead of claiming it is available.
- Use screenshots from the synthetic-data environment. `public/product/pipeline-board.png` is copied from the product repository's `docs/media/pipeline-board.png`.
- The 11 files in `public/design-references` are supplied visual references. They are not displayed as PennyATS product imagery.

## Design direction

The first homepage draft lives in the user's **PennyATS Website** Paper file. It uses an original botanical/editorial visual direction based on PennyATS's dark green, with real product media and restrained interaction. The homepage is the first milestone of the larger public website brief. Later pages should be shipped in focused, reviewable increments.

I reviewed [Superdesign Skill](https://github.com/superdesigndev/superdesign-skill). Its current workflow requires installing its skill and CLI and signing in to Superdesign. Paper was already available in this session and the named file was empty, so it was the direct way to establish the first design. Superdesign can still be evaluated for later iterations after its login and credit availability are confirmed.

## Next milestones

1. Verify and capture additional synthetic-data product screenshots.
2. Add features, use cases, security and trust, support, and documentation pages with shipped versus planned status.
3. Add canonical metadata, a sitemap, structured data, and an optimized social image when the production domain is known.
4. Add automated accessibility, responsive, link, and performance checks before deployment.

## Tracking

The GitHub App currently returns `403 Resource not accessible by integration` when creating an issue in this repository. The issue body prepared for this work is in `docs/issue-draft.md` and should be published to the PennyATS roadmap board as **In Progress** when write access is restored.
