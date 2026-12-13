# Bhada Pasal

A responsive kitchenware storefront for **Bhada Pasal** — cookware, cutlery, storage and
serveware for everyday cooking. The home page keeps the original cinematic, scroll-driven
product story; the rest of the site is a working front-end shop that is ready for a backend.

## What is included

- **Motion landing page** — four scenes (hero, collection, craft, final CTA) with a pinned brass
  kadhai, wheel/touch/keyboard navigation, portrait layouts and reduced-motion support.
- **Shop** — responsive product grid, category filters, search and sorting.
- **Product pages** — artwork, pricing, features, quantity, add-to-cart and buy-now.
- **Cart** — quantity controls, remove/clear, free-delivery progress, persisted in `localStorage`.
- **Checkout** — validated delivery form, payment method selection (demo) and order summary.
- **Order confirmation** — order number, delivery window and a copy of the order held in
  `sessionStorage`.
- **Story and contact pages**, plus a responsive header/footer and mobile navigation.
- **Custom SVG artwork** for every product, so the site has no external image dependencies.

## Routes

| Route          | Description                     |
| -------------- | ------------------------------- |
| `/`            | Motion product story            |
| `/shop`        | Catalog with filters and search |
| `/product/$id` | Product detail                  |
| `/cart`        | Cart                            |
| `/checkout`    | Demo checkout                   |
| `/order/$id`   | Order confirmation              |
| `/about`       | Brand story                     |
| `/contact`     | Store details and message form  |

## Development

```sh
npm install
npm run dev
```

### Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run test` — unit tests
- `npm run lint` — ESLint

## Backend later

The storefront is intentionally front-end only. Cart and orders are stored on the device, and
payment methods are simulated. When wiring a backend, replace the data access in
`src/components/shop/products.ts`, `cart.tsx` and `orders.ts` with API calls.
