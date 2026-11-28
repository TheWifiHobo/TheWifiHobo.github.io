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

Copy an `<article class="product-card">` inside `.product-grid` in `index.html`. Edit the product title, description, and status. Add supported engines or platforms to `.product-details` once confirmed.

```html
<div class="product-details">
  <span class="product-status">Available</span>
  <p class="product-platforms">Supported engines or platforms</p>
</div>
```

Once a marketplace listing is live, add a `.product-links` block after `.product-details` in the same card. Replace the sample destinations with the actual public listing URLs and include the product name in each accessible label. Include only the storefronts where the product is listed.

```html
<div class="product-links">
  <a href="https://example.com/unity-listing" aria-label="Example product on Unity Asset Store">Unity Asset Store</a>
  <a href="https://example.com/fab-listing" aria-label="Example product on Fab">Fab</a>
</div>
```

Put approved thumbnails in `assets/` and update the card’s image path, `width`, and `height`. Use a landscape crop near 1.85:1 for consistent framing. Give screenshots useful alt text when they communicate details the card text doesn’t already cover. The current artwork consists of category illustrations. Update the catalog note when the illustrations are replaced.

To add a game, copy an `<article class="game-card">` inside `.games-grid` in `index.html`. Update the title, genre, and itch.io URL. Give the title and genre unique IDs and match them in `aria-labelledby` and `aria-describedby`. Save the game’s official 315 × 250 itch.io thumbnail in `assets/` and update the image path. A tools catalog can reuse the catalog section and card markup.

## Change the branding

- Edit the color, spacing, and typography variables at the top of `styles.css`. Match the browser theme in the `theme-color` tag in `index.html` when the surrounding color changes.
- `assets/MainPic_2026.png` is the original mark. Replace `logo-384.png` and `favicon-32.png` with square derivatives of the updated mark. The hero background is `studio-grid.webp`.
- Replace `studio-social.jpg` when the sharing artwork changes. Update the Open Graph image URL, dimensions, and alt text in `index.html` as needed.
- Studio contact details appear in the support panel and footer. Update both places when the email address or social profile changes.
