# TechVault

TechVault is a dark-themed gadget catalog and inventory manager. Browse demo hardware, compare specifications, and build a personal collection by adding devices or duplicating an existing product.

## Live Demo

[Open TechVault on Vercel](https://your-project-name.vercel.app) (placeholder link)

## Features

- **Home and catalog** — Next.js renders featured devices on `/` and the full demo catalog on `/products` on the server for each request.
- **Live search** — Search names, prices, and spec values. Filter by brand or show only devices with specs. Results update in the browser as you type.
- **Product details** — Dynamic `/products/[id]` pages show the device, price, specifications, and related products.
- **Inventory management** — Create, view, edit, and delete custom items on `/manage`. Duplicate a read-only demo device to customize its specs.
- **Route boundaries** — `loading.jsx` displays a skeleton, `not-found.jsx` handles missing routes and products, and `error.jsx` offers a retry for unexpected errors.

## Tech stack

- Next.js 16 App Router and React 19 with JavaScript and JSX
- CSS Modules, Tailwind CSS 4, and Lucide React icons
- [RESTful API](https://api.restful-api.dev/objects) for product reads and writes
- Browser `localStorage` for custom inventory and synchronization across tabs

## Local setup

Use Node.js 20.9 or newer and npm. Run these commands from the project root.

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API key or environment variables are required.

### Production build

Stop the development server, then build and preview the production app.

```sh
npm run build
npm start
```

## How the fallback works

If the public API rate-limits requests, times out, or becomes unreachable, the server uses a bundled copy of the 13 demo devices. Their IDs match the public catalog, so links such as `/products/7` still work.

TechVault saves full custom records under `techvault_custom_items` in `localStorage`. The catalog and management pages share these records across reloads and tabs on the same browser and origin. Older ID-only entries are populated when the API next returns their details.

During API outages, new items and edits stay in the browser. Deleting an item removes it from that browser’s inventory even if the remote delete fails. TechVault does not automatically replay failed writes. Clearing site data removes the local collection. Use sample data only, since successful writes go to a public demo API.

## Deploy to Vercel

Import the repository into Vercel, select the Next.js preset, and keep the default build and output settings. After deployment, replace the Live Demo placeholder with the assigned URL.
