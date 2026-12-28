# Working on mirako.computer

The Mirako studio site at https://mirako.computer: static HTML pages and one stylesheet, no build step, no
package.json. The front page is an index: one sentence per product, linking to the product's own site. yap has no site of its own, so
it has a page here. toka, lumiko, kodo and hako have pages too, but the front page does not mention them (the user's call, Dec 2026). Readers are the public; the editor is the user. Open any `.html` file in a browser and it works.

## Words

- **the look**: black page, white on top, calm sentences, a headline that says why ("We got annoyed, so we built these."), one drawing: the logo folded out of paper. Shown in
  `design-system.html`. The user's reference is imput.net. It replaced full-bleed colour stripes in December 2026.
- **iris**: `--iris: #9391C3`, sampled from the X in the mark. Pages are black and white and no longer use it as a ground. It does not get nudged.
- **the mark**: the paper plane, in `mirako-mark.svg`: front fold, right side and tail solid, the two dark faces at 42% (hidden below 40px, for browser tabs only).
  Same corners as always: never move them, outline it or drop a face (a version without the back was tried and rejected). In pages it is the font `mirako-mark.woff2`: `m` is the bright faces, and `mirako.css` lays `d`, the dark ones, under it
  (`<span class="mark">m</span>`), because Chrome leaves svg diagonals jagged. The large paper plane on the front page is the one exception:
  it uses the mark's corners, drawn in the shader in `index.html`.
- **a product's colour**: `--rinai`, `--yap`, `--slate`, `--freeseries`, `--tayf`. It matches the product's own site where there is one.
  The softer versions in `index.html` (`data-k`) tint the plane and the name on hover (on phones the names, always); the full ones were too strong there.
- **status**: `live` (usable today; the front page says "out now", because "live" reads as streaming), `early version` (you can install it, it is rough), `in development` (no release yet), `paused`, `stopped` (plus `internal`). Each is a marker shape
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
- A new or renamed public page: its `<head>` (title, description, `canonical`, `og:url`, `og:image`), its sentence
  in `index.html` if it is an active product, `sitemap.xml`, and the Pages table in `README.md`.
- A status change: the project's page and its sentence in `index.html`. Every product carries its status
  there, in one column: white (`class="out"`) if people can use it today, grey if not. Paused and stopped ones come off the front page.
- Text on a colour is `--stock`, never white. A colour marks one thing at a time.
- A product that gets its own site loses its page here: change its link in `index.html` and add a redirect in `vercel.json`.
- The front page's sentences, `og.png` and `design-system.html` repeat names and colours. Change them together.

## Checks

- There are no automated checks: no tests, no linter, no build.
- Check in a real browser instead: every changed page at phone and desktop width, contrast on text, and the
  page desaturated (each state still tells apart by shape).

## Finishing a change

1. Changed pages viewed in a browser at phone and desktop width.
2. The surfaces above that apply, changed.
3. Statuses still true.
4. Commit with a plain sentence of what changed. Ask before pushing; it is the live site.
