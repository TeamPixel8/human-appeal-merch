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

## Products  (`products/`)  — Drop 001, 12 designs
Each product uses `{handle}-front.png` (card + PDP) and, where the design has a
back print, `{handle}-back.png`. Handles:

- Pakistan: `pakistan-1` (Origin LS), `pakistan-2` (Roots tee), `pakistan-3` (Faisal Mosque, front only)
- Lebanon: `lebanon-1` (Crewneck, front only), `lebanon-2` (Origin LS), `lebanon-3` (Roots tee), `lebanon-4` (Al-Amin Mosque, front only)
- Palestine: `gaza-1` (Origin LS), `gaza-2` (Roots tee)
- Sudan: `sudan-1` (Origin LS), `sudan-2` (Roots tee), `sudan-3` (Khartoum Mosque, front only)

Hats and additional pieces will be added in a later drop.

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
