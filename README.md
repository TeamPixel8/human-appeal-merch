# Human Appeal Shop — Collection 001

Standalone HTML/CSS/JS prototype for the Human Appeal Shop — a premium, faith-forward
streetwear brand rooted in the heritage of Pakistan, Lebanon, Palestine and Sudan.

This prototype is the design/UX reference ahead of a Shopify (Dawn / OS 2.0) build.
Every real commerce touchpoint is marked with a `[SHOPIFY: ...]` placeholder to be
wired into Liquid templates later.

## Run locally

No build step — it's static files. Serve the folder with any static server:

```bash
node .claude/serve.js   # http://localhost:4173
```

## Pages

`index.html` · `shop.html` · `product.html` · `collection.html` · `about.html`
`donate.html` · `contact.html` · `blog.html` · `blog-post.html` · `gift-card.html`
`shipping.html` · `privacy.html`

## Wireframe mode

Append `?wireframe=1` to any URL (or use the bottom-left toggle) for a grayscale
schematic view for stakeholder review. `?wireframe=0` returns to the styled view.

## Deploy

Static site — deploys to Vercel with zero configuration (root `index.html`).
