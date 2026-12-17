# abhijeet-vishwasrao-website

Personal website, served by GitHub Pages from `main` (root). Plain HTML, CSS and a little JavaScript, no build step.

- `index.html` home: header photograph with the intro card, then the timeline built from `data/timeline.json`
- `research.html`, `publications.html`, `talks.html`: the research cards, the full publication list, talks / honors / news
- `css/style.css` one stylesheet; dark (black, white text) is the default, light (white, black text) via the toggle. One text colour
  per theme: hierarchy comes from size and weight only. Font: Besley, served from `assets/font/` (OFL, licence beside it)
- `js/site.js` theme toggle, timeline, cards that open on hover, tap or Enter, enlarged figures (reduced motion respected)
- `data/timeline.json` one entry per line: `level` (1 = highlight, figure and headline either side of the spine; none = box; 3 = one line
  with a small logo), `date`, `sort`, `title` (a headline), `logos` (files in `assets/logo/`; `fill` or `cover`
  change how they sit), `mark` (text instead of a logo), and what opens: `full`, `venue`, `org`, `text`, `img`, `zoom`, `credit`,
  `photo` (an extra picture, such as the NeurIPS one)
- `assets/img/portrait.jpg` the round portrait in the sidebar of all four pages (400 x 400)
- Cache busting: the pages load `css/style.css?v=N` and `js/site.js?v=N`. GitHub Pages caches for 10 minutes and browsers longer; bump N
  in all four pages whenever the CSS or JS changes (`sed -i 's/?v=32/?v=33/' *.html`).
- `assets/logo/dark/` versions of the logos for the black theme (dark lettering turned white, paper removed), used by the one-line timeline
  entries, the highlights and the moving line of collaborators at the foot of `research.html`. A new logo there needs both versions
  (`DARK` / `ASIS` in `js/site.js` say which files have one)
- `assets/cv/` a copy of the one-page CV from writing-room

Image sources: header, vortex street behind Rishiri Island, NASA (public domain, turned 90 degrees). Paper figures from the arXiv sources of
2605.14022, 2506.00214 (city figure adapted from Lim et al. 2022, CC BY 4.0), 2605.05586, 2604.09584, 2511.04641; quenching figure from
hal-04750779; geometries, model diagram and wire-coil render from the APS DFD 2026 deck; rig photographs, portrait and NeurIPS photograph A.V. Logos belong to their owners.

Linked into `writing-room` as the submodule `personal/website/`: edit, commit and push here first, then bump the
pointer in writing-room (see writing-room's README, section "Submodules"). Content facts come from
`writing-room/personal/curriculum-vitae/master.md`; when that changes, update `data/timeline.json` and the pages.
