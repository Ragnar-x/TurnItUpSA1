# Turf It Up SA — Homepage concept

## Files
- `index.html` — semantic homepage structure
- `styles.css` — responsive styling, layout and visual effects
- `script.js` — mobile navigation, scroll reveal, subtle hero parallax and demo enquiry handling

## Run locally
Open `index.html` in a browser. For best results, use a local development server (for example VS Code Live Server).

## Add the hero video
1. Create an `assets` folder beside `index.html`.
2. Save an approved, compressed MP4 as `assets/turf-it-up-hero.mp4`.
3. Add a still image as `assets/hero-poster.jpg`.
4. The video element is already configured for autoplay, muted, looping and inline playback.
5. Make sure Turf It Up SA has authorised use of the Instagram footage. Prefer the original video file over embedding/downloading an Instagram stream.

## Replace demo photography
The service and project cards currently use remote Unsplash images as temporary visual placeholders. Replace these CSS background images with authorised Turf It Up SA project photographs before presenting the site as a finished client-specific build.

## Important production notes
- The contact form is a front-end demo. It opens a pre-filled email using `mailto:`; it does not securely submit or store enquiries. Connect a form backend/service before launch.
- Confirm the exact service descriptions, product catalogue, contact numbers, service area, warranties and company claims with the client. Do not publish unverified claims.
- The product CTA currently links to the company's existing website as a temporary destination.
- Test mobile video performance and provide a compressed poster fallback.
