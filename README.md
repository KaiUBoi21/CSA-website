# Chinese Society of Austin website redesign

Responsive static website retaining CSA's colors and community content.

## View the website

Open `dist/index.html` in a browser, or install Node.js and run:

```sh
npm run preview
```

Then visit http://127.0.0.1:4173.

## Edit

- `dist/style.css`: Website styling, hero typography, and continuous sponsor strip.
- `dist/app.js`: Navigation, photo viewer, sponsor pause/resume, and search.
- `work/build.mjs`: HTML page generator.
- `work/assets.json` and `work/pages.json`: Captured content and asset mappings.
- `dist/assets/`: Local website images.

After changing the page generator, run `npm run build`. Run `npm run check` to validate internal links, assets, and retained content.

This project does not require npm dependencies. The original website at https://www.texascsa.org/ has not been changed. Membership and donations connect to the existing CSA services.

See `dist/README.txt` for content notes and image permission considerations.
