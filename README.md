# mirako.computer

The Mirako site. Static HTML and one stylesheet, no build step — open any file in a browser
and it works.

## Pages

| File | What it is |
|---|---|
| `index.html` | Homepage. The thesis, what we work on, the shop. |
| `issues.html` | **issues** — self-hosted tracking with an MCP. The lead product. |
| `yap.html` | **yap** — agent sessions on one machine that see each other. In development. |
| `slate.html` | **slate** — a notepad that keeps every tab and reads agents' markdown. In development. |
| `toka.html` | **toka** — one tool instead of twenty. |
| `lumiko.html` | **lumiko** — docs an agent can use. Stopped. |
| `kodo.html` | **kodo** — the one we stopped, and why. |
| `hako.html` | **hako** — the shelf. |
| `tayf.html` | **tayf** — Turkish news bias analysis. A side project. |
| `design-system.html` | The Ledger. Tokens, state markers, and how it relates to Zen Brutalism. |
| `demo.html` | A mock of the issues app. `noindex`, and nothing in it is real. |

## The stylesheet

**`mirako.css` is the only source of truth.** Every page links it; a page's own `<style>` block
holds only what that page adds on top. Do not copy the token block into a new page — if it
appears twice, one copy is already wrong.

The system is documented, and demonstrated, at `design-system.html`.

Two rules worth knowing before editing:

- **Colour is reserved for what is moving.** The accent marks a live project, something a machine
  did, or the one primary action on a surface. Never a heading or a link.
- **Every state is a shape before it is a colour.** Print a new marker in greyscale; if you can
  still tell it apart, it is a real marker.

### The accent

`--mach: #9391C3`. It was measured, not chosen — it is the flat fill of the X in the Mirako mark,
the modal pixel value in the shape. It does not get nudged. Zen Brutalism's `#8F90C2` is this
same colour, rounded.

## Deploying

Point any static host at the repo root. There is nothing to build.

`robots.txt` disallows `demo.html`; `sitemap.xml` lists the ten real pages.

`vercel.json` turns on clean URLs: `slate.html` is served at `/slate`, and `/slate.html` redirects there. Links between
pages keep the `.html`, so they also work from disk. `canonical`, `og:url` and `sitemap.xml` use the clean form.

## Honesty

Project statuses on this site are accurate on purpose — `in development`, `paused`, `stopped` —
including the reasons things died. If you change a status here, change it because the status
changed.
