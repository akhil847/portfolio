# Portfolio

A dark, developer-themed personal site with a live 3D background (Three.js + a GLSL shader).
Plain HTML/CSS/JS: no build step and no npm install.

## Edit your content

Everything you'd want to change is in **`data.js`**: name, roles, links, about text, experience,
projects and skills. Search it for `TODO`.

- **Photo:** put an image at `assets/me.jpg` and set `photo: "assets/me.jpg"` in `data.js`.
  A portrait (4:5) works best. With no photo, the page shows your initials.
- **Resume:** put your PDF at `assets/resume.pdf`.

## Run it locally

```
node dev-server.mjs
```

Then open http://localhost:5173.

## Deploy on Render (free)

1. Push this folder to a new GitHub repo.
2. In Render: **New**, then **Blueprint**, and pick the repo. `render.yaml` sets it up as a
   **Static Site** (free, and it doesn't sleep like the web service plan does).
3. Every push to `main` redeploys automatically.

For a custom domain, open the site in Render, then go to **Settings** and **Custom Domains**.

## Files

| File | What it does |
| --- | --- |
| `data.js` | All the content |
| `index.html` | Page structure |
| `styles.css` | Look and layout |
| `main.js` | Renders content, typing effect, scroll reveals, card tilt |
| `scene.js` | The 3D background |
| `dev-server.mjs` | Local preview only (Render doesn't use it) |
