# Atifact: portfolio of Atif Abbas

Static site, deployed by Vercel from `main`.

- `index.html`, `style.css`, `app.js`: the page
- `projects.js`: projects and About text (also edited by `/admin.html`)
- `viewer.js`: bundled three.js viewer for `assets/model/sensor.glb`
- `assets/brand/`: logo files. `mark.svg` for light backgrounds, `mark-light.svg` for dark, `avatar.png` for profiles, `social.png` for link previews
- Contact form: Formspree, delivered to Gmail

**Add a profile photo:** set `image` in `initialAboutData` (or use the admin page). The About section shows it automatically.

`upwork/` is a separate page with projects only and no contact details. Deploy it with Root Directory set to `upwork`.
