# TERRA & THREAD — repository notes

Premium kitchen-textile storefront (React 18 + Vite 6 + Tailwind 3, React Router 6).
The `Pacman *` folders are unrelated legacy Java exercises and are not part of the app.

## Run

- Sandbox: `docker compose -f docker-compose.base44.yml up -d` (web on host port 3000).
  Dependencies install into a named `node_modules` volume at container start; source is bind-mounted for hot reload.
- Build check: `npm run build`.
- No backend or database: the catalogue lives in `src/data/products.js`; cart, wishlist, recently-viewed and the demo account persist in `localStorage`.

## Structure

- `src/data/products.js` — products, categories, colours, materials, price bounds (single source of truth).
- `src/data/content.js` — brand, navigation, collections, footer links, info pages, shipping methods, Instagram URL.
- `src/context/StoreContext.jsx` — cart / wishlist / recently viewed / toasts / drawer state.
- `src/components/home/*` — homepage sections; `src/components/product/*` — cards & filters; `src/components/layout/*` — header, drawers, footer.
- `src/pages/*` — routes (see `src/App.jsx`).

## Notes

- Product images live in `public/images/` and were AI-generated to the brand's terracotta/cream art direction; accessory shots are crops of `cat-accessories.jpg`.
- Checkout is a clearly labelled demo: it validates the form, records a demo order and clears the bag, and never claims a real payment.
- Preview host/origin handling relies on the platform-provided `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` (passed through Compose) and `server.host = 0.0.0.0` in `vite.config.js`.
