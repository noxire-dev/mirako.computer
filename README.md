# mirako.computer

The Mirako site. Static HTML and one stylesheet, no build step — open any file in a browser
and it works.

## Pages

| File | What it is |
|---|---|
| `index.html` | The index: one sentence each for FreeSeries, slate, Rinai, tayf and yap, linking to their own sites, and the logo folded out of paper (a small WebGL shader). |
| `yap.html` | **yap** — agent sessions on one machine that see each other. Early version. |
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

- **Black page, white on top.** Each product owns a colour, but it marks one thing at a time. On the front page a
  softer version (`data-k` in `index.html`) colours the plane and the name while you point at that product. Phones have no pointer, so there the names keep their colour.
- **The logo in a page is a font.** `mirako-mark.woff2` has two glyphs, `m` (bright faces) and `d` (dark faces, added by `mirako.css`), traced from `mirako-mark.svg`: Chrome leaves
  svg diagonals jagged on ordinary screens and smooths text properly. Use `<span class="mark" aria-hidden="true">m</span>`.
- **Every state is a shape before it is a colour.** Look at a new marker in greyscale; if you can still tell it
  apart, it is a real marker.
- **Iris, `#9391C3`, is Mirako's.** It is the flat fill of the X in the mark. It does not get nudged.

Archivo is served from here (`archivo.woff2`, licence in `archivo-OFL.txt`; cut down to Latin plus the Turkish letters). Martian Mono, for code, comes from Google.

## Deploying

Point any static host at the repo root. There is nothing to build.

`robots.txt` disallows `demo.html`; `sitemap.xml` lists the front page and yap. toka, lumiko, kodo, hako and the design page still work by address, but nothing on the front page links to them.

`vercel.json` turns on clean URLs: `yap.html` is served at `/yap`, and `/yap.html` redirects there. Links between
pages keep the `.html`, so they also work from disk. `canonical`, `og:url` and `sitemap.xml` use the clean form. It also sends `/freeseries`, `/slate`,
`/rinai`, `/issues` and `/tayf` to the products' own sites. `slate/site` and `freeseries_radar/site` are deployed from their own repos.

## Honesty

Project statuses on this site are accurate on purpose — `live` (the front page says "out now"), `early version`, `in development`, `paused`, `stopped` —
including the reasons things died. If you change a status here, change it because the status
changed.
