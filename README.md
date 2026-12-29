# Nasimi (ناسيمي) Storefront

Bilingual (Arabic/English) contact-lens store. Free static hosting, no backend,
no payment gateway. Checkout = cart summary sent to the WhatsApp number in
`config.js`. The cart total is the products total; shipping is confirmed on
WhatsApp before the order is confirmed.

## Files

- `index.html` — page shell, SEO/meta, loads the scripts below in order.
- `config.js` — WhatsApp number, Google Sheet CSV URL, optional analytics ID
  and social links, built-in product photos.
- `css/` — `tokens.css`, `base.css`, `components.css`, `layout.css`.
- `js/core.js` — i18n, state, catalog loading/normalization.
- `js/cart.js` — cart store, revalidation against the current catalog,
  WhatsApp order message.
- `js/components/` — `ui.js`, `product.js`, `cart-ui.js`, `shell.js`
  (header/footer/search/filters).
- `js/pages.js` — home, shop, brands, product, about, policy pages
  (`#/shipping`, `#/returns`, `#/privacy`).
- `js/app.js` — hash router + boot.
- `products-fallback.csv` — bundled catalog used if the Google Sheet cannot
  be loaded (after any cached copy).
- `images/` — built-in product photos referenced from `config.js`.
- `robots.txt`, `sitemap.xml` — SEO basics. Note: routing is hash-based, so
  only the home URL is separately indexable until product pages get real URLs.
- `tests/` — Node tests (no dependencies): `node --test tests/*.test.js`.

There is no build step.

## How the owner edits products (Google Sheet)

The site reads the published Sheet CSV in `config.js` (`sheetCsvUrl`) live;
edits appear within minutes. If the Sheet fails, the last cached copy is used,
then `products-fallback.csv`.

Required columns:

| Column | Notes |
| --- | --- |
| `id` | Unique per product. Duplicate IDs: the first row wins. |
| `title` | Product name. |
| `brand` | Brand name. |
| `category` | `Colored Lenses`, `Clear Lenses`, or `Solutions & Accessories` (common variants are normalized). |
| `price` | Number in EGP, must be greater than 0. Rows without a valid id, title, or price are skipped. |
| `colors` | Separate several with `\|` (e.g. `Grey\|Gold`). If empty, a color named in the title is used. |
| `duration` | `1 Day`, `Monthly`, `Quarterly`, or `Yearly`. If empty, an explicit cue in the title (e.g. "1 Day", "Yearly") is used. |
| `power` | `yes`/`no` (case-insensitive). |
| `image` | Photo URL. Several links separated by `\|`, or use `image2` … `image6`. Sheet photos take priority over `config.js` photos. |
| `stock` | `yes`/`no` (case-insensitive). `no` hides the product. Empty means in stock. |

Optional columns:

| Column | Notes |
| --- | --- |
| `rating` | Number; stars are shown only when present. |
| `toric` | `yes`/`no`. Overrides detecting "Toric" in the title. |
| `multifocal` | `yes`/`no`. Adds an ADD selector. |
| `sph_min`, `sph_max`, `sph_step` | Per-product sphere range, e.g. `sph_min=-8`, `sph_max=0`. Defaults: +6.00 to −10.00 in 0.25 steps (MYLENS: 0 to −8). |
| `cyl_values` | Toric cylinder choices separated by `\|`. |
| `add_values` | Multifocal ADD choices separated by `\|`. |

To hide a product: set `stock` to `no`. To add one: add a row with a new
unique `id`.

Saved carts are revalidated against the current catalog when the cart opens
and at checkout: prices/titles/photos are refreshed, and items that are
missing, out of stock, or invalidly priced are removed with a notice.

## Optional configuration (`config.js`)

- `analyticsId` — Google Analytics 4 ID (`G-...`). Empty = no analytics loaded.
- `social` — `instagram` / `facebook` / `tiktok` URLs shown in the footer.
  Empty values are hidden.
- `whatsappNumber` — international format, no `+`. Every displayed number and
  WhatsApp link on the site is derived from this one value.

## Deploy on GitHub Pages (free)

Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder:
`/ (root)`. The store appears at
<https://ahmabouelnaga.github.io/nasimi-store/>.

Optional later: buy a custom domain and set it in Settings → Pages → Custom
domain (update the canonical/OG URLs in `index.html`, `robots.txt`, and
`sitemap.xml` to match).

## Development

```sh
for f in config.js js/*.js js/components/*.js; do node --check "$f"; done
node --test tests/*.test.js
python3 -m http.server 8000   # then open http://localhost:8000
```

CI (`.github/workflows/ci.yml`) runs the syntax checks and tests on push and
pull requests.

## Notes

- Language: Arabic default with an English toggle; the choice is remembered
  per visitor. Customer details typed at checkout are saved only in the
  visitor's own browser.
- Policy page wording (shipping / returns / privacy) deliberately does not
  state fees or timeframes; those are confirmed on WhatsApp. Update the texts
  in `js/core.js` once final terms are decided.
- Upgrade path: the same Sheet data can be imported into Shopify or
  WooCommerce later.
