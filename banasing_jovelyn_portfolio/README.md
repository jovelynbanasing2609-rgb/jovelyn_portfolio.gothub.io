# Jovelyn Banasing — BSEMC Portfolio

An editable personal portfolio for **Jovelyn Banasing**, a 2nd Year BS Entertainment and Multimedia
Computing (BSEMC) student at the **State University of Northern Negros (SUNN)**, Sagay, Negros
Occidental.

The site is a single page with six sections — Home, About, Skills, Projects, Creative Works, and
Contact — plus an in-browser **Edit mode** so the content can be updated without touching code.

> **Before publishing:** the projects, creative works, and contact links are sample content. Replace
> them with your own work and real links (see the checklist below).

---

## Files

```
banasing_jovelyn_portfolio/
├── index.html                 All page content and structure
├── styles.css                 Theme, layout, responsive rules, edit-mode styles
├── script.js                  Edit mode, saving, image replacement, export, nav behaviour
├── README.md                  This file
└── assets/
    ├── favicon.svg            Browser tab icon
    ├── profile/avatar.svg     Hero portrait
    ├── graphics/desk.svg      About-section illustration
    ├── projects/              Project card images
    │   ├── lumen.svg
    │   ├── campus-companion.svg
    │   └── signal-lost.svg
    └── works/                 Creative-work images
        ├── neon-grove.svg
        ├── kite-ember.svg
        ├── studyflow.svg
        ├── hudyaka.svg
        ├── little-rover.svg
        └── last-broadcast.svg
```

There is **no build step and no framework** — plain HTML, CSS, and JavaScript. All artwork is
original SVG created for this portfolio, so there are no licensing or image-hosting concerns.

---

## Preview locally

**Option A — just open it**

Double-click `index.html`. Everything works offline except the Google Fonts (which fall back to
system fonts).

**Option B — local server (recommended, matches GitHub Pages)**

If you use XAMPP, place the folder in `htdocs` and visit:

```
http://localhost/banasing_jovelyn_portfolio/
```

Any static server works, for example:

```bash
python -m http.server 8000
```

---

## Edit mode (no code needed)

1. Click **Edit** in the header.
2. **Text** — click any text and type. Changes save to your browser automatically.
3. **Links** — click a link while editing to enter its URL (e.g. `https://github.com/yourname`).
4. **Images** — click an image to choose a new file. It is resized and stored in the browser.
5. Click **Done** to leave edit mode.

Edits live in your browser's `localStorage` under the key `jb-portfolio-content-v1`, so they are
visible only on this device and browser.

### Publish your edits

Local edits do **not** change `index.html` on disk. To make them permanent:

1. Enter Edit mode and make your changes.
2. Click **Download HTML** — a new `index.html` is downloaded with your edits baked in.
3. Replace the `index.html` in this folder with the downloaded file.
4. Keep `styles.css`, `script.js`, and the whole `assets/` folder next to it.
5. Upload/publish that folder. Then use **Reset** (or clear site data) on the live site if you ever
   want to drop old local edits.

> Tip: after downloading, open the new `index.html` locally and check that your images and links
> still look right. Replaced images are embedded in the file, so the export can get large if you
> add many photos.

---

## Personalization checklist

Replace these sample details before submitting or publishing:

- [ ] **Hero** — name, year level, program, short intro, "currently building" note.
- [ ] **About** — your real background, interests, and goals; replace the desk illustration with a
      photo if you prefer.
- [ ] **Skills** — adjust the self-assessed levels and tools to match what you actually use.
- [ ] **Projects** — replace the three sample projects (Lumen, Campus Companion, Signal Lost) with
      your own. Each card needs:
      - title and category
      - short description
      - your role
      - tools used
      - status (e.g. Ongoing, Completed, Concept)
      - link to the project page, repository, or build
      - an image (screenshot, mockup, or artwork)
- [ ] **Creative Works** — keep the template layout but swap in your own pieces. The assignment
      requires at least **three original works**; each should list title, type, tool, year, and a
      description. You can delete extra cards or add more.
- [ ] **Contact** — replace `jovelyn.banasing@example.com` and the placeholder GitHub, ArtStation,
      itch.io, LinkedIn, and YouTube links with your real profiles. Remove any you do not use.
- [ ] **Footer** — update the year and any credits.
- [ ] **Meta tags** — update `<title>` and the `<meta name="description">` in `index.html` if your
      focus changes.

### Editing the source directly

You can also edit `index.html` in any text editor:

- Text inside elements with `data-edit="..."` is editable in Edit mode.
- Links use `data-edit-link="..."`; images use `data-edit-img="..."` and sit inside a
  `.media` wrapper with `data-media`.
- Keep the `alt` text on every image accurate — it is part of the accessibility grade.
- To add a project or creative work, copy an existing `<article>` block and update its text,
  image path, and link.
- To remove an item, delete its whole `<article>` block.

---

## Publishing with GitHub Pages

1. Create a GitHub account if you do not have one.
2. Create a new repository, e.g. `portfolio` (public).
3. Upload the contents of this folder to the repository root, keeping the structure:
   `index.html`, `styles.css`, `script.js`, `README.md`, and `assets/`.
4. In the repository, go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
6. Save and wait for the site URL:
   `https://<your-username>.github.io/portfolio/`
7. Open the URL, test every link and image, and try the Edit button.

If you rename the repository to `<your-username>.github.io`, the site will be served at
`https://<your-username>.github.io/`.

### Before you submit

- Test on a phone and on desktop.
- Check that every navigation link scrolls to the right section.
- Check all project/creative-work images load.
- Check contact links open the correct profiles and email.
- Run a quick keyboard test: `Tab` through the page, use the mobile menu, and confirm focus is
  visible.

---

## Accessibility notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a skip link.
- Visible focus styles and keyboard-operable menu.
- Descriptive `alt` text for meaningful images; decorative graphics are hidden from assistive tech.
- `prefers-reduced-motion` support disables animation.
- Content is readable without JavaScript; Edit mode is an enhancement only.

If you replace images, update the `alt` text to describe the new image. Avoid "image of" or
"picture of" — describe what matters.

---

## Technical notes

- **Fonts:** Sora and Inter via Google Fonts, with system fallbacks.
- **Storage:** `localStorage` key `jb-portfolio-content-v1`.
- **Export:** builds a standalone `index.html` from the current DOM; it still references
  `styles.css`, `script.js`, and `assets/`, so publish the whole folder — not the HTML alone.
- **Images:** replacements are resized to a maximum of 1500 px and stored as JPEG data URLs to keep
  the page fast. Very large source images may take a moment to process.
- **Browser support:** current Chrome, Edge, Firefox, and Safari.

---

## Credits

Design, code, and all SVG artwork created for this portfolio. No third-party images or icon packs
are used. Replace the sample content with your own work before publishing.
