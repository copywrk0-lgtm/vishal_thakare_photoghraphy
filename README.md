# Vishal Thakare Photography & Films — demo

Static HTML/CSS/JS portfolio preview. No framework migration or backend.

## Before launch
- Replace `assets/videos/hero-loop.mp4` with a short, compressed MP4 approved by Vishal.
- Replace `assets/images/placeholders/hero-poster.svg` only if a real approved poster is supplied.
- Replace the CSS placeholder frames with approved photographs; do not use mood-board or stock images as portfolio work.
- Add the real YouTube video IDs to `SITE_CONFIG.youtubeFilms` in `script.js`.
- Add Vishal's verified WhatsApp number and email to `SITE_CONFIG` in `script.js`.
- Replace the About copy with a biography approved by Vishal.

## Media behaviour
- The hero video is muted, looping and inline. The poster remains visible if the MP4 is not present.
- YouTube iframes are created only after a visitor clicks a configured film.
- The enquiry form builds prefilled WhatsApp and/or mailto links in the browser. No form data is sent to a server.

## Search visibility
The site has `noindex, nofollow` metadata, a blocking `robots.txt`, and a Vercel `X-Robots-Tag` header. This discourages indexing but is not access control. Use Vercel Deployment Protection if the preview must be private.

## Local preview
Open `index.html` directly or serve the folder with any static development server.
