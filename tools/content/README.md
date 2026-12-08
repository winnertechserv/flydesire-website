# Site content

The destination and course pages are static HTML generated from the files in this
folder. Edit the content here, then run:

```
node tools/build.mjs        # regenerate pages + sitemap.xml
node tools/sync-shell.mjs   # push the shared header/menu/footer into the hand-written pages
```

Editing a generated `index.html` directly works for a quick fix, but the next build
overwrites it — lasting changes belong here.

| File | What it holds |
| --- | --- |
| `countries-1..4.mjs` | The eight destination pages, one object each |
| `courses.mjs` | Course categories for `/courses/` plus the detailed course pages |
| `pages.mjs` | How It Works, Study Abroad Updates shell, and the three legal pages |

`LAST_REVIEWED` in `tools/build.mjs` sets the review date printed on every page.

## Before each review

Fees, visa conditions and work rights change. When you bump `LAST_REVIEWED`, check
the figures against the official links listed at the bottom of each destination page,
and keep the wording conditional — "subject to current rules and individual
eligibility", never a guarantee of a visa, PR, admission or a job.
