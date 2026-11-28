# WifiHobo Studios website

Static publisher and customer support website for WifiHobo Studios. The repository contains the site as it is served. There is no build or dependency installation.

## Preview locally

Open `index.html` in a browser, or run this command from the repository root if you have Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost:8000](http://127.0.0.1:8000/). To simulate project hosting, serve the parent directory and open the site folder by name in the browser.

## Enable GitHub Pages

1. Push these files to the root of the repository’s `main` branch.
2. In GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/ (root)**, then save. The **Pages** settings panel shows the site URL after deployment. The `.nojekyll` file lets GitHub Pages serve these files directly.
4. For a fork, project site, or custom domain, set the canonical link, `og:url`, and `og:image` in `index.html` to the deployed HTTPS URLs. The stylesheet, script, navigation, and image paths used by the page are relative to the site.

[GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Update the catalog

Copy an `<article class="product-card">` inside `.product-grid` in `index.html`. Edit the product title, description, and status. Give the title a unique `id` and match it in the gallery’s `aria-labelledby`. Add supported engines or platforms to `.product-details` once confirmed.

```html
<div class="product-details">
  <span class="product-status">Available</span>
  <p class="product-platforms">Supported engines or platforms</p>
</div>
```

Save the product renders as WebP in a subfolder of `assets/packs/`. Landscape images near 16:10 frame well in the gallery. Inside `.gallery-viewport`, copy an `<a class="gallery-slide">` for each render and update its `href`, image `src`, dimensions, and descriptive alt text. Set `hidden` on every slide after the first so visitors without JavaScript still see the lead render. Galleries with two or more images automatically get previous, next, and pause controls.

Once a marketplace listing is live, add a `.product-links` block after `.product-details` in the same card. Replace the example URLs with the public product listing URLs and use the product name in the accessible labels. Include a button for each storefront carrying the product.

```html
<div class="product-links" role="group" aria-label="Marketplaces for Example product">
  <a class="button button-secondary" href="https://example.com/unity-listing" aria-label="Example product on Unity Asset Store">Unity Asset Store</a>
  <a class="button button-secondary" href="https://example.com/fab-listing" aria-label="Example product on Fab">Fab</a>
  <a class="button button-secondary" href="https://example.com/itch-listing" aria-label="Example product on itch.io">itch.io</a>
</div>
```

To add a game, copy an `<article class="game-card">` inside `.games-grid` in `index.html`. Update the title, genre, and itch.io URL. Give the title and genre unique IDs and match them in `aria-labelledby` and `aria-describedby`. Save the game’s official 315 × 250 itch.io thumbnail in `assets/` and update the image path. A tools catalog can reuse the catalog section and card markup.

## Change the branding

- Edit the color, spacing, and typography variables at the top of `styles.css`. Match the browser theme in the `theme-color` tag in `index.html` when the surrounding color changes.
- `assets/MainPic_2026.png` is the original mark. Replace `logo-384.png` and `favicon-32.png` with square derivatives of the updated mark. The hero background is `studio-grid.webp`.
- Replace `studio-social.jpg` when the sharing artwork changes. Update the Open Graph image URL, dimensions, and alt text in `index.html` as needed.
- Studio contact details appear in the support panel and footer. Update both places when the email address or social profile changes.
