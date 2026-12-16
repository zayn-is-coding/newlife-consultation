# Image Slots — Drop-In Guide

Replace the Unsplash placeholders below by **overwriting each file in place** (keep the exact filename). The code already points at these paths, so no code changes are needed — drop the file in and the site picks it up on the next build/deploy.

## How to replace an image

1. Save the new photo with the **exact filename** listed below (same folder, same name).
2. Recommended specs: **≥1600px wide**, landscape orientation, JPG or WebP, **under 300 KB** when possible.
3. Re-run `npm run build` (or redeploy) — done.

> The client screenshots directly in `public/images/` (e.g. `Screenshot_2026*.jpg`, `IMG_2026*.jpg`) are **intentional proof/results assets** — do not replace those.

## Priority slots (your two attached images) — DONE ✅

| Save file as | Where it renders | Content |
|---|---|---|
| `public/images/home/matt-foxx-IUY_3DvM__w-unsplash.jpg` | Homepage parallax break #1 — `app/_home-content.tsx:161` (also used as Contact OG image) | ✅ Replaced — two colleagues at a laptop, modern glass office (2000×1429 JPEG) |
| `public/images/services/helena-lopes-PGnqT0rXWLs-unsplash.jpg` | Services page parallax break — `app/services/_services-content.tsx:227` | ✅ Replaced — presentation at a screen, brick-wall office (2000×1333 JPEG) |

## Remaining placeholder slots (for Steffon's images)

| Save file as | Where it renders | Status |
|---|---|---|
| `public/images/home/proven-results.jpg` | Home value-prop card #1 (`app/_home-content.tsx:87`) **and** home parallax break #2 (`:271`) — one file, two places | Unsplash placeholder |
| `public/images/home/personal-touch.jpg` | Home value-prop card #2 (`app/_home-content.tsx:88`) | Unsplash placeholder |
| `public/images/home/fast-simple.jpg` | Home value-prop card #3 (`app/_home-content.tsx:89`) | Unsplash placeholder |
| `public/images/about/hannah-busing-Zyx1bK9mqmA-unsplash.jpg` | About page mission image (`app/about/page.tsx:99`) | Unsplash placeholder |
| `public/images/about/redd-francisco-5U_28ojjgms-unsplash.jpg` | About workspace gallery (`app/about/page.tsx:174`) | Unsplash placeholder |
| `public/images/about/nastuh-abootalebi-eHD8Y1Znfpk-unsplash.jpg` | About workspace gallery (`app/about/page.tsx:175`) | Unsplash placeholder |
| `public/images/about/charlesdeluvio-Lks7vei-eAg-unsplash.jpg` | About workspace gallery (`app/about/page.tsx:176`) | Unsplash placeholder |

## Notes

- Value-prop cards render at roughly 500×440 (crop-friendly landscape); parallax breaks and the About mission image render large — prioritize quality on those.
- Unused file: `public/images/home/mantas-hesthaven-_g1WdcKcV3w-unsplash.jpg` (not referenced anywhere; safe to delete).
- Dead duplicates: `/images/*.jpg` at the repo **root** (outside `public/`) are not served — safe to delete.
