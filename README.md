# Where does engineering education happen?

Interactive map of engineering education settings. Click a box to zoom into its nested circle of research domains.

## Run locally
    npm install
    npm run dev

## Build for hosting
    npm run build

This creates a `dist/` folder. Upload `dist/` to Netlify Drop, or deploy the repo on Vercel or Netlify (build command `npm run build`, output directory `dist`).

## Files
- `src/data.js`: the domains (A–G), the clickable boxes, and the arrows. Edit content here.
- `src/Diagram.jsx`: the main map.
- `src/Nested.jsx`: the nested circle view.
- `src/App.jsx`: switches between the two with a zoom animation.
- `src/styles.css`: all styling.
