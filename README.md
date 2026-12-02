# Sovongdy & Votey · Khmer Wedding Invitation

A Khmer-first, static wedding invitation for 22 October 2027 at 7:00 AM in Phnom Penh. Built with Vue 3, Vite, TypeScript, Tailwind CSS, GSAP and Lucide.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The preview command serves that build locally.

If Windows PowerShell blocks `npm.ps1`, use `npm.cmd` in place of `npm` for the commands above. To preview on your phone, run `npm.cmd run dev -- --host` and open the Network URL printed by Vite while both devices are on the same Wi-Fi.

## Make it yours

Edit `src/data/wedding.ts`. Review the sample Khmer invitation and closing text before publication. Use `YYYY-MM-DD` and 24-hour `HH:mm` values. The configured IANA time zone determines the countdown instant. Add only parent names and contact details approved for public display.

| Feature | Configuration |
| --- | --- |
| Photographs | Put approved couple, gallery and venue images in `public/assets/images/couple/`, `gallery/` and `venue/`. Use root-relative paths, real pixel dimensions, and descriptive alt text. Prefer compressed WebP or AVIF. Set `hero`, `closingPhoto`, each person's `portrait`, `gallery`, or `venue.photo`. Until then the hero and portraits use ornamental placeholders. |
| Schedule | Populate `agenda` in display order with confirmed times, Khmer names and optional descriptions. |
| Venue | Set `venue.mapsUrl` to the verified Google Maps listing and optionally `venue.embedUrl` to the Google Maps embed URL. The address and copy button work independently. |
| KHQR | Store the real QR image in `public/assets/images/qr/`. Add an entry to `gifts` with an approved bank label, account holder, and a verified account number or QR image. Check the destination against the bank app before publishing. |
| RSVP | Set `rsvp.endpoint` or copy `.env.example` to `.env.local` and set `VITE_RSVP_ENDPOINT`. Use a public HTTPS endpoint that accepts multipart POSTs, permits your site's origin, and responds with a successful status and JSON `{"ok":true}` on receipt. Test with the site domain before sending links. Alternatively set `contact` with an approved RSVP contact label and URL. |
| Music | Put approved or licensed audio in `public/assets/music/` and set `music.src`, `volume` (0–1) and `playOnOpen`. The first play requires a guest action. |
| Social preview | Set `social.domain`, `description`, `image`, and `imageAlt`. Replace the bundled 1200×630 PNG with approved artwork if desired. Vite emits crawler-readable metadata in the HTML. |

To create a personalized URL, use `new URLSearchParams({ guest: 'ឈ្មោះភ្ញៀវ' }).toString()` and append it after `?`. Example structure `https://dyteywedding.moun.live/?guest=GuestName`. Guest names are rendered as text. Use names only and omit phone numbers or other private details. The site's Share button always uses the generic URL.

## Ornaments and fonts

The SVGs in `public/assets/kbach/` are original Khmer-inspired placeholders. Replace them with artwork the couple approves and has permission to publish. Keep the existing filenames, transparent backgrounds and SVG view boxes. `KhmerOrnament.vue` supplies sizing, placement, optional tint and animation.

The Google Fonts stylesheet and font hierarchy live in `src/styles/main.css` and `src/styles/typography.css`. To self-host, put appropriately licensed WOFF2 files and their licenses under `public/assets/fonts/`, define `@font-face` with `font-display: swap`, and remove the remote import. Test Khmer shaping and mobile line breaks before replacing a font.

## Deploy on Vercel

1. Push the project to a Git repository and import it into Vercel. Select Vite and Node.js 24. The checked-in `vercel.json` sets the build command and `dist` output.
2. If using the RSVP environment variable, add it in Vercel's environment settings before building and deploy again after any change.
3. Confirm the Vercel preview works. Add `dyteywedding.moun.live` in the Vercel project's Domains settings.
4. In Cloudflare DNS for `moun.live`, create the record Vercel specifies for `wedding` as DNS only. Add any ownership verification record Vercel requests. Confirm verification and HTTPS in Vercel before sharing. [Vercel custom domain guide](https://vercel.com/docs/domains/set-up-custom-domain)
5. On the live domain, check messaging-app previews, the map listing, real RSVP receipt, payment destination and music playback where configured.

Indexing defaults to `noindex,nofollow`. Set `social.index` to `true` and rebuild to opt in. Noindex does not make the site private. Anyone with the URL can access its content, and anyone with a personalized link can see its guest name.

## Project layout

```text
public/assets/      Kbach SVGs, photo placeholders and sharing artwork
src/components/     Shared UI and wedding sections
src/composables/    Countdown, guest links, music and GSAP lifecycle
src/data/          Central wedding configuration
src/styles/        Design tokens, Khmer typography and responsive styles
src/types/         Wedding configuration types
src/utils/         Date, numeral and clipboard helpers
tests/             Date, time-zone and personalization checks
```
