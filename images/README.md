# Image drop-in guide

Every image slot on the site is a labeled placeholder with an `<img>` layered on
top. **Drop a file at the path below and it appears automatically** — no code
changes. If a file isn't there yet, the gray labeled placeholder shows instead
(no broken-image icons), so you can add photos one at a time.

- Format: `.jpg` (filenames are case-sensitive, all lowercase)
- Recommended: compress to keep each under ~300–400KB; landscape shots ~1600px wide

---

## Gallery — "Worn in the World" (home)
`gallery/worn-1.jpg` … `gallery/worn-6.jpg`  (6 images, mixed orientations, masonry)

## Journal (blog)
- `journal/featured.jpg` — featured story (home highlight + blog page)
- `journal/post-1.jpg` … `journal/post-6.jpg` — the 6 journal cards
- `journal/article-hero.jpg` — article hero (blog-post)
- `journal/article-body.jpg` — in-article figure

## Products  (`products/`)
Card thumbnail — one per product, named by its handle:
`made-of-mountains-hoodie.jpg`, `truck-art-crewneck.jpg`,
`cedar-of-the-coast-hoodie.jpg`, `vintage-beirut-long-sleeve.jpg`,
`tatreez-border-hoodie.jpg`, `olive-branch-crewneck.jpg`,
`pyramid-silhouette-hoodie.jpg`, `nile-heritage-long-sleeve.jpg`,
`heritage-keffiyeh.jpg`, `hunza-wool-scarf.jpg`, `sabr-tumbler.jpg`

Product detail page gallery — 4 per product, `{handle}-1.jpg` … `{handle}-4.jpg`
(e.g. `made-of-mountains-hoodie-1.jpg`, `-2.jpg`, `-3.jpg`, `-4.jpg`).
1 = front on model, 2 = back print, 3 = detail, 4 = fabric macro.

## Countries  (`countries/`)
- Shop-by-country cards: `pakistan.jpg`, `lebanon.jpg`, `palestine.jpg`, `sudan.jpg`
- Donate appeal cards: `pakistan-appeal.jpg`, `lebanon-appeal.jpg`, `palestine-appeal.jpg`, `sudan-appeal.jpg`

## Pages  (`pages/`)
- `about-story.mp4` — About brand film (drop-in video). Optional poster: `about-story.jpg`
- `about-process.jpg`
- `collection-hero.jpg`
- `donate-hero.jpg`
- `contact.jpg`
- `gift-card.jpg` (gift-card page)

## Already in place
- `hero.jpg` — homepage hero
- `logo.svg` — brand logo (header / footer / mobile menu)
