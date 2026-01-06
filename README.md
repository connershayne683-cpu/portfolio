# Portfolio — Sean Smallwood (CAD + Computational Design)

A modern, responsive, static portfolio tailored for CAD-focused work (AutoCAD Mechanical / Inventor / FreeCAD) and automation-heavy roles like Handshake AI’s Project Moonstone.

## Quick start (local)

Open `index.html` directly in a browser, or run a tiny local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What’s included

- **Responsive UI**: mobile navigation, polished cards/sections, smooth layout across screen sizes
- **Interactivity**:
  - theme toggle (saved in your browser)
  - filterable + searchable “Selected work” section
  - CAD gallery lightbox (click an image to zoom)
  - “copy template” button for outreach
- **CAD-forward structure**: gallery + Moonstone-readiness mapping (tools → deliverables → workflow)

## Add your real AutoCAD / Inventor / FreeCAD work (recommended)

Replace the placeholder images in `assets/` with your real screenshots/exports:

- `assets/cad-sample-01.svg` → replace with an AutoCAD Mechanical dimensioned print (PNG/JPG/SVG)
- `assets/cad-sample-02.svg` → replace with an Inventor assembly + callouts/BOM capture
- `assets/cad-sample-03.svg` → replace with a FreeCAD parametric/constraints screenshot
- `assets/cad-sample-04.svg` → replace with an AutoCAD sheet layout/title block + revisions

If you replace with PNG/JPG, just keep the same filenames (or update the `src` paths in `index.html`).

## Edit projects / skills

Open `script.js` and edit:

- `PROJECTS` to change the “Selected work” cards
- `SKILLS` to change the skill tags

## Deploy (GitHub Pages)

This is a plain static site. If you use GitHub Pages, you can publish from the repository root.

Files:
- `index.html`
- `styles.css`
- `script.js`
- `assets/`
