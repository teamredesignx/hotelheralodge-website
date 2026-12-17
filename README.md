# Hotel Hera Lodge · Website

**Live site: [hotelheralodge.com](https://hotelheralodge.com)**

The public website of **Hotel Hera Lodge** (Tilganga, Kathmandu, near Tribhuvan International Airport): rooms, meals, airport pickup, photos, and everything a guest needs to find the lodge and get in touch. It loads fast on any phone, speaks three languages, and can be installed on a phone's home screen like an app.

Room bookings are handled by the separate reservation app at **[reserve.hotelheralodge.com](https://reserve.hotelheralodge.com)** (code: [hhl-reservations](https://github.com/teamredesignx/hhl-reservations)). Every **Book now** button on this website links to it.

---

## What it does

**For the guest**

- **Home** with the four room types (Standard, Single, Double, Deluxe), check-in and check-out times, and a one-tap **Book now**.
- **Meals**: breakfast, lunch and dinner on request, with a photo slideshow.
- **Airport pickup**: a full-screen looping video of a plane landing, how a pickup works in four steps, the lodge's pickup van, good-to-know tips and an FAQ. One tap opens WhatsApp.
- **Gallery**: a draggable 3D sphere of photos that picks and previews photos on its own, then the photos in chapters (rooms, building, reception and meals, around us, events and mementos), each with its own layout, and a full-screen viewer with swipe and arrow keys.
- **About us**: the founder's portrait and message, the team and a few key facts.
- **Footer** on every page with the address, phone numbers, email, WhatsApp, a map with **Get directions**, the services list and the Facebook page.
- **Legal pages**: Privacy Policy, Terms of Use and Guest Policies.
- **Three languages**: English (at `/`), Nepali (`/ne`) and Hindi (`/hi`). The switch is in the header.
- **Install as an app** (PWA): on Chrome, Edge and Samsung Internet a button opens the browser's own install prompt. On iPhone and iPad, which have no such prompt, it shows step-by-step instructions for Add to Home Screen.
- Built for phones first, with large touch targets and plain wording.

**For the hotel**

- Every phone number, address, link and map in one small file (`lib/hotel.ts`).
- All wording for the three languages in one file (`lib/content.ts`).
- No database and no logins: it is a fast, static-first site that needs almost no maintenance.

---

## Pages

| Address | Page |
|---|---|
| `/` | Home (rooms) |
| `/meals` | Meals |
| `/airport-pickup` | Airport pickup |
| `/gallery` | Gallery |
| `/about` | About us |
| `/legal/privacy-policy` | Privacy Policy |
| `/legal/terms-of-use` | Terms of Use |
| `/legal/guest-policies` | Guest Policies |

Add `/ne` or `/hi` in front for Nepali and Hindi, for example `/ne/gallery`. Old addresses for pages that were removed (`/services`, `/contact`, `/videos`, `/rooms`) redirect to the home page.

---

## Technology

| Area | Choice |
|---|---|
| Framework | Next.js (App Router) with React and TypeScript |
| Styling | Hand-written CSS, responsive for laptop, tablet and phone |
| App features | Web manifest, service worker (offline pages and cached photos) and an install button |
| 3D gallery | CSS 3D transforms, no extra libraries |
| Media | Compressed photos and short looping videos served from `public/media` |
| Hosting | Vercel (automatic deploys from GitHub) |

The only runtime dependencies are `next`, `react` and `react-dom`.

---

## Project structure

| Path | What it is |
|---|---|
| `app/[lang]/layout.tsx` | The page frame: header, footer, language, schema.org data for search engines |
| `app/[lang]/page.tsx` | The home page |
| `app/[lang]/[section]/page.tsx` | Meals, Airport pickup, Gallery and About us |
| `app/[lang]/legal/[doc]/page.tsx` | The three legal pages |
| `app/[lang]/sections.tsx` | The content of each page |
| `app/[lang]/Header.tsx` | The menu and language switch |
| `app/[lang]/Gallery.tsx`, `Dome.tsx` | The gallery chapters, the 3D sphere and the photo viewer |
| `app/[lang]/PickupVideo.tsx` | The looping plane video that keeps itself playing on phones |
| `app/[lang]/InstallButton.tsx` | The "Install this site as an app" button |
| `app/[lang]/RoomShowcase.tsx`, `Slideshow.tsx` | The room slider and the meals slideshow |
| `app/globals.css` | All styling |
| `app/manifest.ts` | App install settings (name, icons, colours) |
| `lib/hotel.ts` | Phone numbers, email, links, map and address facts |
| `lib/content.ts` | All wording in English, Nepali and Hindi |
| `lib/legal.ts` | The text of the legal pages |
| `lib/media.ts`, `lib/media.json` | Which photos appear where, and their sizes |
| `public/media` | Photos, thumbnails and videos |
| `public/assets`, `public/icons`, `public/fonts` | Logos, covers, app icons and fonts |
| `public/sw.js` | The service worker |
| `next.config.ts` | Redirects, rewrites and security headers |

---

## Getting started

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # run the production build locally
```

No environment variables are needed.

---

## Editing the site

| To change | Edit |
|---|---|
| Phone numbers, email, WhatsApp, map, address | `lib/hotel.ts` |
| Any wording on the pages, in all three languages | `lib/content.ts` |
| Privacy, terms and guest policies | `lib/legal.ts` |
| Which photos show in the gallery, rooms and slideshow | `lib/media.ts` (and add the file under `public/media`) |
| Colours, spacing and layout | `app/globals.css` |
| The airport pickup video | `public/media/pickup/plane.mp4` and `plane.webm` |

Nepali and Hindi wording is written for this site and should be checked by a native reader before big changes go live. The legal pages are in English, with a short note on the Nepali and Hindi pages that the English version applies.

---

## Deployment

The site is deployed on **Vercel** from the `main` branch of this repository. Every push to `main` builds and publishes automatically. Pull requests get their own preview address.

The service worker only runs on `https` (or `localhost`). That means the install prompt and offline support work on the live site, but not on a phone opened through a plain `http://` network address.

---

## Credits

Plane video: *Airplane Approaching for Landing in Black and White* by Nui MALAMA, from [Pexels](https://www.pexels.com/video/airplane-approaching-for-landing-in-black-and-white-29555334/) (free to use under the Pexels license).

---

## Want a website like this?

**[Team Redesign](https://teamredesign.com)** is a website redesign studio. We take confusing websites and make them clear, fast and easy to use on a phone. We designed and built this website for Hotel Hera Lodge.

**[Send us your website](mailto:contact@teamredesign.com?subject=Website%20redesign&body=Hi%20Team%20Redesign%2C%20here%20is%20my%20website%3A%20)** and we'll show you what a redesign looks like.

| | |
|---|---|
| **Website** | [teamredesign.com](https://teamredesign.com/) |
| **Email** | [contact@teamredesign.com](mailto:contact@teamredesign.com) |
| **GitHub** | [github.com/teamredesignx](https://github.com/teamredesignx) |
| **Instagram** | [instagram.com/teamredesignx](https://www.instagram.com/teamredesignx/) |
| **Facebook** | [facebook.com/teamredesignx](https://www.facebook.com/teamredesignx/) |
| **X** | [x.com/teamredesignx](https://x.com/teamredesignx) |
| **YouTube** | [youtube.com/@teamredesignx](https://www.youtube.com/@teamredesignx) |
| **LinkedIn** | [linkedin.com/company/teamredesignx](https://www.linkedin.com/company/teamredesignx) |

&copy; 2026 Team Redesign. All rights reserved. Built for Hotel Hera Lodge.
