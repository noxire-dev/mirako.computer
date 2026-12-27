# Working on mirako.computer

The Mirako studio site at https://mirako.computer: static HTML pages and one stylesheet, no build step, no
package.json. It describes the studio and each project (Rinai, FreeSeries, yap, slate, toka, lumiko, kodo and Kodr, hako, tayf) with its real
status. Readers are the public; the editor is the user. Open any `.html` file in a browser and it works.

## Words

- **the Ledger**: the site's design system, documented and demonstrated in `design-system.html`.
- **the accent**: `--mach: #9391C3`, sampled from the X in the Mirako mark. It does not get nudged.
- **status**: `live` (usable today), `in development`, `paused`, `stopped` (plus `internal`). Each is a marker shape
  before it is a colour: `.nib out` is live, `.nib live` is in development, then `.nib paused` and `.nib stopped`.

## Ways to hurt yourself

1. **Production.** The repo is linked to a Vercel project (`.vercel/project.json`, untracked) and pushed to
   `github.com/noxire-dev/mirako.computer`. Treat a push to main as a public deploy. Run no Vercel deploy
   commands without asking.
2. **Honest statuses.** A project's status changes only because the project's status changed. The reasons
   kodo and lumiko stopped stay on the site. A project with a private repo and no public site is not listed.
3. **`demo.html` is a mock.** Nothing in it is real, it is `noindex`, and `robots.txt` disallows it. Don't link
   it from anywhere that implies otherwise.
4. `.vercel/` and `.claude/settings.local.json` are local. Don't commit them.

## Hit every surface

- Tokens and shared components: `mirako.css` only. The screenshot switcher is `shots.js`. A page's own `<style>` block holds what that page adds.
  Never copy the token block into a page.
- A new marker or token: `mirako.css` and its entry in `design-system.html`.
- A new or renamed public page: its `<head>` (title, description, `canonical`, `og:url`, `og:image`), the row
  in `index.html`'s work list if it is a project, `sitemap.xml`, and the Pages table in `README.md`.
- A status change: the project's page and its row in `index.html`.
- The accent appears only on what is moving: a live project, a machine's entry, the one primary action.
  Never a heading or a link.

## Checks

- There are no automated checks: no tests, no linter, no build.
- Check in a real browser instead: every changed page at phone and desktop width, contrast on text, and the
  page desaturated (each state still tells apart by shape).

## Finishing a change

1. Changed pages viewed in a browser at phone and desktop width.
2. The surfaces above that apply, changed.
3. Statuses still true.
4. Commit with a plain sentence of what changed. Ask before pushing; it is the live site.
