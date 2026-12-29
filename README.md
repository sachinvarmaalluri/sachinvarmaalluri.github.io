# Sachin Varma Alluri: personal site

Static site for https://sachinvarmaalluri.github.io. A small Node script generates the HTML, with no packages to install. Needs Node 16.15 or newer.

| Command | What it does |
| --- | --- |
| `npm run dev` | Preview at http://localhost:4173. Rebuilds when you save; refresh to see it. |
| `npm run check` | Build, then check links, media, alt text and private data. |
| `npm run deploy` | Build, check and publish. |

## Change your photo and text

Everything about you is in `profile.mjs`: your photo, greeting, typed words, introduction, education, interests, skills and contact line.

**Your photo:** save it in `public/media/`, for example `me.jpg`, then edit `hero`:

    hero: { src: '/media/me.jpg', w: 800, h: 800, alt: 'Portrait of Sachin' },

A square photo about 800 pixels wide works best. `ogImage` is the 1200 by 630 picture shown when the homepage link is shared.

**Resume:** save it as `public/resume.pdf` and set `resume: '/resume.pdf'` in `site.config.mjs`. Resume buttons then appear in the menu and hero. Remove your phone number and address from the PDF first.

**Name, email, LinkedIn, web address:** `site.config.mjs`.

## GoBot

Edit `projects/gobot/index.mjs`. Set `github` to a URL to replace "Source code coming soon" with a button, and `report` to add a report button.

## Add a project

1. Create `projects/my-project/index.mjs`, using GoBot's as the model.
2. Put its photos and videos in `public/media/my-project/`.
3. Import it in `projects/index.mjs` and add it to the list.

The homepage shows one card per project, and the card opens that project's page.

Required: `slug`, `title`, `tagline`, `tag`, `summary`, `dateLabel`, `context`, `technologies`, `metrics`, `image`, `cardImage` (or `cardMedia` for a video), `sections`.
Required: `areas`, for example `['AI', 'Robotics']`, which drives the homepage filter. Optional: `sourceNote`, `cards` (overview cards at the top of the project page, each linking to a section), `award`, `myRole`, `github`, `report`, `demo`, `ogImage` (1200 x 630), `seoTitle`, `seoDescription`. `status: 'draft'` keeps a project off the site.

A section is `{ id, title, intro, blocks: [...] }`. Block types are in `lib/blocks.mjs`: `text`, `figure`, `split` (with an `image` or a YouTube `video`), `steps`, `strip`, `link`, `diagram`, `networks`, `priority`, `annotated`, `bars`, `challenges`, `video`, `gallery`, `table`, `columns`, `quote`, `note`, `source`, `pairs` (two-series bar chart), `duo` (two charts side by side), `judge` (pick-an-answer example).

## Publishing

- `source` branch: this code.
- `main` branch: the built site, written by `npm run deploy`. Don't edit it by hand. GitHub Pages serves it from the root folder (Settings > Pages).
- `simulation-version` branch: an earlier design with a playable GoBot, kept on this computer.

Font: Montserrat, SIL Open Font License.
