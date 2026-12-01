# Hotel Bismi

A mobile-first restaurant website for Hotel Bismi in Bahour, Puducherry. It uses Vite, vanilla JavaScript, and CSS.

## Run locally

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or later.

```sh
npm install
npm run dev
```

Open the URL Vite prints. To build and serve the production output locally, run:

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host. Rebuild after updating business information, the menu, or files in `public/`.

## Update the restaurant and menu

Edit [src/restaurant.js](src/restaurant.js). It contains the business details, English and Tamil names, the lunch and night menus, and the optional assets. Address components and coordinates also feed the Restaurant structured data in the production HTML. If the business moves, update the display address, structured address, coordinates, and Maps links together.

- **Dishes.** Add an entry to `menu.lunch` or `menu.night`. Give it a unique, stable `id`, a `category` of `chicken`, `egg`, or `veg`, and names in both `en` and `ta`. Stable IDs preserve customers’ saved takeaway selections.
- **Prices.** Add a numeric `price` in rupees to any dish once the owner confirms it. Omit the field for dishes without a confirmed price.
- **Opening hours.** Add confirmed entries to `restaurant.hours`, each with English and Tamil text as `{ en: '…', ta: '…' }`. Leave the array empty while hours are pending.
- **Interface text.** Update both languages in [src/strings.js](src/strings.js). Language and takeaway selections are saved in the customer’s browser. Orders are confirmed by phone.

## Add photos and the 3D storefront

1. Put the original storefront image in `public/photos/` and set `storefrontPhoto` to the public-relative path, such as `photos/storefront.webp`. The same photo appears in the hero and in the 3D fallback. Leave the field empty to use the typographic artwork.
2. Put dish images in `public/photos/` and add a public-relative `photo` field to each matching dish, such as `photos/chicken-biriyani.webp`. Use photos of Hotel Bismi’s actual dishes.
3. The included `public/models/hotel-bismi.glb` is an illustrative reconstruction based on the storefront reference photos. To update it, replace that file with a self-contained GLB and update `restaurant.modelNote` to describe the new model. The viewer loads when someone chooses **View in 3D**. A missing or unreadable file, or an unsupported device, displays the storefront fallback. Check the model on a touch device and desktop before publishing.
4. Optionally add entries to `restaurant.hotspots` after checking their placement on the real model. Each entry takes a unique `id`, a model-space `position` string in metres, a surface `normal` string, and a bilingual `label` with `en` and `ta`. Use the [model-viewer editor](https://modelviewer.dev/editor/) to find and verify each hotspot’s coordinates.

After an update, check both languages and menu tabs in the production preview. The supplied storefront screenshots were available as visual references. Use an original storefront image file for the site.

## Deploy with GitHub Pages

GitHub Pages uses **Deploy from a branch → main → / (root)**. The Vite source entry point is `src/index.html`. The repository root contains the generated `index.html`, `assets/`, `models/`, and `photos/` for GitHub Pages.

After editing source files or replacing public assets, run `npm run build:pages`, then commit the source changes and the updated generated files together. Push to `main` to publish.
