# mirako.computer

The Mirako site. Static HTML and one stylesheet, no build step — open any file in a browser
and it works.

## Pages

| File | What it is |
|---|---|
| `index.html` | The index. FreeSeries, slate, Rinai, tayf and yap, each linking to its own site, then the rest. |
| `yap.html` | **yap** — agent sessions on one machine that see each other. In development. |
| `toka.html` | **toka** — one tool instead of twenty. |
| `lumiko.html` | **lumiko** — docs an agent can use. Stopped. |
| `kodo.html` | **kodo** — stopped, and so is Kodr, its second try. |
| `hako.html` | **hako** — the shelf. |
| `design-system.html` | The look: colours, type, status markers, rules. |
| `demo.html` | A mock of the issues app from August, before it became Rinai. `noindex`, nothing in it is real, and it keeps the old look in `demo.css`. |

## The stylesheet

**`mirako.css` is the only source of truth.** Every page links it; a page's own `<style>` block
holds only what that page adds on top. Do not copy the token block into a new page — if it
appears twice, one copy is already wrong.

The system is documented, and demonstrated, at `design-system.html`.

Rules worth knowing before editing:

- **A colour fills a whole section.** Each product owns one, and it covers its row on the front page
  and the top of its page, if it has one here. Paused, stopped and internal projects sit on graphite.
- **Every state is a shape before it is a colour.** Look at a new marker in greyscale; if you can still tell it
  apart, it is a real marker.
- **Iris, `#9391C3`, is Mirako's.** It is the flat fill of the X in the mark. It does not get nudged.

Archivo is served from here (`archivo.woff2`, licence in `archivo-OFL.txt`). Martian Mono, for code, comes from Google.

## Deploying

Point any static host at the repo root. There is nothing to build.

`robots.txt` disallows `demo.html`; `sitemap.xml` lists the seven real pages.

`vercel.json` turns on clean URLs: `yap.html` is served at `/yap`, and `/yap.html` redirects there. Links between
pages keep the `.html`, so they also work from disk. `canonical`, `og:url` and `sitemap.xml` use the clean form. It also sends `/freeseries`, `/slate`,
`/rinai`, `/issues` and `/tayf` to the products' own sites. `slate/site` and `freeseries_radar/site` are deployed from their own repos.

## Honesty

Project statuses on this site are accurate on purpose — `live`, `in development`, `paused`, `stopped` —
including the reasons things died. If you change a status here, change it because the status
changed.
