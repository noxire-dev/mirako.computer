# Working on mirako.computer

The Mirako studio site at https://mirako.computer: static HTML pages and one stylesheet, no build step, no
package.json. The front page is an index: one row per product, linking to the product's own site. Projects without a site of
their own (yap, toka, lumiko, kodo and Kodr, hako) have a page here. Readers are the public; the editor is the user. Open any `.html` file in a browser and it works.

## Words

- **the look**: a row or a page belongs to one thing, and that thing's colour fills it edge to edge. Shown in
  `design-system.html`. It replaced "the Ledger" (hairlines, one accent) in December 2026.
- **iris**: `--iris: #9391C3`, Mirako's own colour, sampled from the X in the mark. It does not get nudged.
- **the mark**: the path in `mirako-mark.svg`, filled and stroked, at every size. The front fold and the tail are solid.
  Never redraw it, outline it or fill its parts separately.
- **a product's colour**: `--rinai`, `--yap`, `--slate`, `--freeseries`, `--tayf`. It matches the product's own site where there is one.
- **status**: `live` (usable today), `in development`, `paused`, `stopped` (plus `internal`). Each is a marker shape
  before it is a colour: `.nib out` is live, `.nib live` is in development, then `.nib paused` and `.nib stopped`.

## Ways to hurt yourself

1. **Production.** The repo is linked to a Vercel project (`.vercel/project.json`, untracked) and pushed to
   `github.com/noxire-dev/mirako.computer`. Treat a push to main as a public deploy. Run no Vercel deploy
   commands without asking.
2. **Honest statuses.** A project's status changes only because the project's status changed. The reasons
   kodo and lumiko stopped stay on the site. A project with a private repo and no public site is not listed.
3. **`demo.html` is a mock.** It keeps the old look through its own `demo.css`; leave both alone.
   Nothing in it is real, it is `noindex`, and `robots.txt` disallows it. Don't link it from anywhere that implies otherwise.
4. `.vercel/` and `.claude/settings.local.json` are local. Don't commit them.

## Hit every surface

- Tokens and shared components: `mirako.css` only. A page's own `<style>` block holds what that page adds.
  Never copy the token block into a page.
- A new marker or token: `mirako.css` and its entry in `design-system.html`.
- A new or renamed public page: its `<head>` (title, description, `canonical`, `og:url`, `og:image`), its row
  in `index.html` if it is a project, `sitemap.xml`, and the Pages table in `README.md`.
- A status change: the project's page, its row in `index.html`, and its colour: only live and in-development projects
  have one. Paused, stopped and internal pages use `.head.quiet`.
- Text on a colour is `--stock`, never white. Inside a dark section the colour marks one thing at most.
- A product that gets its own site loses its page here: change its row's link and add a redirect in `vercel.json`.
- The front page's rows, `og.png` and `design-system.html` repeat names and colours. Change them together.

## Checks

- There are no automated checks: no tests, no linter, no build.
- Check in a real browser instead: every changed page at phone and desktop width, contrast on text, and the
  page desaturated (each state still tells apart by shape).

## Finishing a change

1. Changed pages viewed in a browser at phone and desktop width.
2. The surfaces above that apply, changed.
3. Statuses still true.
4. Commit with a plain sentence of what changed. Ask before pushing; it is the live site.
