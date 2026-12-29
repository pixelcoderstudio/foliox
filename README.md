# FolioX

**Template 30 / Portfolio / PixelCoderStudio**

FolioX is a responsive, editorial portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, React Router, and Lucide React. It includes 12 projects with individual case studies, a live portfolio showreel, 8 journal articles, 8 services, a career timeline, 14 skills, 6 sample testimonials, a demo inquiry form, and a local template customizer. All images, fonts, music, content, and UI logic ship with the frontend.

There is no database, login, API key, external CMS, or form delivery service. The sample professional, clients, work history, qualifications, testimonials, achievements, proficiency levels, publication dates, and outcomes are illustrative. Replace them before presenting this as a real portfolio.

## Install and run

Use Node.js 20.19+ or 22.12+ and npm. From the project root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The default is `http://localhost:5173`. No environment file is required. Use `npm install` instead of `npm ci` if intentionally updating the lockfile.

```sh
npx tsc --noEmit      # Strict type check of the React source
npm run build         # Production output in dist/
npm run preview       # Preview the built site locally
```

## Deploy

Deploy **all of `dist/`**, including the icons, manifest, sharing image, `images/`, `previews/`, `studio-track.mp3` and `third-party-notices.txt`, at the root of a static HTTPS site. The build inlines application code, styles, and fonts in `index.html`. Public images and audio remain separate for browser caching and lazy loading. Do not open the HTML directly with `file://`.

React Router uses real paths, so configure the host to serve `index.html` for routes that do not match a file. Do not redirect the address bar to `/`. Test a hard reload on `/work/forma` and `/journal/type-in-context` after deployment.

- **Netlify / compatible hosts:** build command `npm run build`, publish directory `dist`. The fallback in `public/_redirects` is copied during the build.
- **Vercel:** choose the Vite preset, output directory `dist`, and configure a catch-all rewrite from `/(.*)` to `/index.html` after static files.
- **Nginx:** set the document root to the deployed folder and use `try_files $uri $uri/ /index.html;` inside `location /`.

If deploying under a subdirectory, align the `<base>` tag in `index.html`, Vite's base, `BrowserRouter`'s basename, the manifest, icons, and public media URLs with the mount point. The supplied configuration targets a domain root. Use HTTPS for native share and clipboard support. If browser permissions are unavailable, a selectable address dialog is provided.

### Favicon and sharing

The blue FolioX mark is defined in `src/assets/identity.ts`. It is shared by the wordmark, favicon, showreel, live preview and CV. The following generated files are included, so you do not need additional tools to deploy the default branding:

- `public/favicon.svg`, `public/favicon-32x32.png` and `public/favicon.ico` (16, 32 and 48 px) for browser tabs.
- `public/foliox.svg` for Safari pinned tabs and `public/apple-touch-icon.png` (180 px) for Apple home screens.
- `public/icon-192.png`, `public/icon-512.png` and `public/icon-maskable-512.png` for `public/site.webmanifest`.
- `public/foliox-cover.jpg` for a 1200 x 630 Open Graph and social link preview.

Before publishing, set `VITE_SITE_ORIGIN` to your public HTTPS origin without a trailing slash in `.env.local` or your hosting provider's build settings, then rebuild. This gives link crawlers an absolute preview image URL. Without it, the site uses a root-relative path and resolves it against the browser origin. The static app shell includes the site-wide social card. Page titles, descriptions and Open Graph metadata update in the browser as visitors navigate. Crawlers that do not run JavaScript see the static defaults from `index.html`, not local edits.

To change the published mark, edit `xPath` in `src/assets/identity.ts` or the default accent in `src/data/profile.ts`, then run `npx playwright install chromium`, `node scripts/identity.mjs` and `npm run build`. The script renders from source defaults in a clean browser, without accessing private data from the local demo. Review the generated social cover and update the text and pinned-tab color in `index.html` and app information in `public/site.webmanifest` to match your identity. You can also supply your own assets with these filenames and dimensions.

## Pages

| URL | Purpose |
| --- | --- |
| `/` | Home, featured showreel, selected work, introduction, services, expertise, process, experience, testimonials and journal |
| `/about` | Biography, values, interests, qualifications and printable demo CV |
| `/work` | Search, filter, sort, switch grid/list, star, save and play the displayed selection |
| `/work/:slug` | Case study, credits, process, photos, example outcomes, related work and next project |
| `/services` | Expandable offerings, comparison and inquiry links with the service preselected |
| `/experience` | Interactive career history, sample achievements, skills and education |
| `/skills` | Design, development and creative tabs, proficiency meters and tool marks |
| `/journal` | Featured article, topics and full-text search |
| `/journal/:slug` | Article, inline photography, quote, sharing, previous/next and related articles |
| `/testimonials` | Clearly labelled fictional client feedback and project references |
| `/contact` | Validated local inquiry, visual references, review, print and download |
| `/customize` | Live template customization demo, also available at `/builder` |

The header returns when you scroll up. Use the menu or **Ctrl+K / Cmd+K** for a combined search of pages, projects and journal entries. Use the arrow keys to move through results, Enter to open one, and Escape to dismiss. The scroll cue goes to `/#selected`. Unknown paths and slugs render a not-found view with a return link.

## Showreels and galleries

Select **Play showreel** on Home to watch the current featured collection. The default four projects play for 24 seconds. In Work the reel follows the results in their current order, including a category, search, or Favorites selection. The reel is a live sequence built from local images, not a pre-rendered video. The project link in the player opens the current case study.

- Use the play button, the image area, or **K** to pause or resume. Drag the timeline to seek. Swipe or use the arrows to switch chapters. With the timeline focused, arrow keys make fine adjustments instead.
- Sound is off initially. Enabling it plays the bundled instrumental score, `public/studio-track.mp3`. The track repeats for longer selections. Escape or closing the dialog stops both the visuals and audio. Switching browser tabs pauses the reel.
- Each six-second chapter uses a title photograph, the project cover, then a diptych. `src/components/Showreel.tsx` controls the timing and shots; `src/styles/showreel.css` handles framing and animation. The first four project images are used. Two-image projects reuse their images in the last cut. Reduced-motion mode uses still cuts instead of zooms and wipes.
- Choose a thumbnail below a featured project to change its preview. Use **Quick view** on an image or open a case study photograph for the full gallery. Swipe, use the filmstrip, or use Left/Right to change photos. Click, scroll, pinch or use `+` / `-` to zoom, then drag or use Shift+Arrow to pan. Use `0` to fit the image and Escape to close. Supported browsers animate the transition from a project or article cover into its detail page.

## Customize without editing code

1. Choose **Customize FolioX** from the menu or footer. This is a preview tool, not a publishing system.
2. Edit the name, professional title, location, headline, biography and availability. Use line breaks in a custom headline if you want a specific rhythm. The portrait signature is hidden when the sample name changes.
3. In **Hero portrait**, choose or drop a JPEG, PNG or WebP file up to 12 MB. Zoom, drag or use the arrow keys to position it. The browser re-encodes the photo before saving. **Adjust crop** keeps the full optimized frame available for later edits. Choose monochrome or color, toggle the ink orbit, or restore the demo photo. The signature also hides on uploaded photos.
4. Choose an accent with the picker or enter a six-digit hex value. Review the tab icon and select **Download favicon** to export a matching SVG. Saving the profile also updates your tab icon in supporting browsers. Installed shortcuts still use the shipped files. Change the theme and compare the desktop and mobile previews. On a phone, use the eye control to jump back to the preview.
5. Set the contact email and social URLs. The default social links open the network homepages, not invented accounts. Supply full `https://` profile URLs, or leave a social field empty to hide it.
6. Open **Featured projects** to add, remove and arrange projects with drag and drop or the move buttons. Play the draft lineup before saving. Open **Sample content** to change project client credits, article publication dates or skill demonstration percentages.
7. Select **Save changes**. Only this browser is updated. Unsaved edits do not survive navigating away. Use **Reset demo content** and confirm to restore the original data, portrait, light theme, featured selection and empty favorites.

**Transfer settings** exports the current valid draft as `FolioX-settings.json`. To move to another browser, import the file in the same template, confirm **Load draft**, review the preview and select **Save changes**. Loading a file is not an automatic save. The file includes the contact email and optional portrait, so keep it private. It excludes favorites and all inquiry details. Import accepts only this template's versioned format with recognized project slugs and validated values; it does not execute code or fetch portrait URLs.

On **Work**, use the star to add or remove featured work and the heart to manage favorites. Newly starred projects are shown first. The home section shows up to six; when there are no stars it shows the four most recent entries as *Recent work*. Search and filter choices are part of the URL, so filtered views can be bookmarked. Stars and favorites themselves are local, not shared with another visitor.

## Edit the published template

Local customizer values never change the deployed files. To make a change visible to everyone, edit the source, rebuild and redeploy. Clear saved demo overrides in your test browser when reviewing new source defaults.

| File or folder | What to change |
| --- | --- |
| `src/App.tsx` | React Router routes and provider composition |
| `src/main.tsx` | React root and global CSS import |
| `src/data/profile.ts` | Default identity, biography, availability, accent, contact links and navigation |
| `src/data/projects.ts` | Project records, featured defaults, descriptions, galleries and case study narratives |
| `src/data/articles.ts` | Article titles, slugs, dates, topics, image sequences, pull quotes and paragraphs |
| `src/data/services.ts` | Services, deliverables, processes, suitable clients, timings and process steps |
| `src/data/career.ts` | Timeline, education, certifications, achievements, skills, software and testimonials |
| `src/data/images.ts` | Image keys, alt descriptions and image path helper |
| `src/assets/Signature.tsx` | The sample hand-drawn signature and its visibility rule |
| `src/components/` | Hero, portrait cropper, featured editor, showreel, search, lightbox, service rows, inquiry references and article components |
| `src/layouts/` | Navigation, mobile drawer, footer, progress indicator and article reading layout |
| `src/pages/` | Individual page compositions and page-specific copy, including the biography and personal statement |
| `src/context/` | Theme, editable profile, sample data, project management and toast state |
| `src/hooks/` | URL filters, page metadata, scroll restoration, section reveals and gallery gestures |
| `src/utils/` | Storage, portrait processing, settings validation, colour contrast and downloads |
| `src/styles/` | Design tokens, typography, page layouts, interactions and responsive rules |
| `public/` | Locally served WebP images, showreel score, favicon, third-party notices and deployment fallback |

### Projects and case studies

Duplicate a `Project` in `src/data/projects.ts` and give it a unique, lowercase, hyphenated `slug`. Use a numeric year, an array of services and tools, and at least two valid image keys. The first image is the cover. Later images appear through the story and in the lightbox. The first four sample projects demonstrate the longer format. Fill in each narrative field and use outcomes you can substantiate. The category menu is derived from the data. Default featured flags use `featured: true`. Array order controls the next-project sequence and the order within a year.

If renaming or removing projects, update `testimonials[].project` in `career.ts`, each `example` in `services.ts`, the capability links in `pages/Skills.tsx`, and any direct editorial references. Keep multiple entries for the next/related experience. The sample client edit in the builder changes the credit, not every mention in prose.

### Journal and profile

An article has an introductory paragraph, a quote, sections with headings and paragraphs, and three image keys (cover and two inline photos). Use an ISO `YYYY-MM-DD` publication date. The first record is featured and the first three appear on Home. Reading times are calculated from the text. Adding a category automatically adds a topic filter. Update the featured editorial link on the About page if its slug changes.

Change `defaultProfile` for the published identity. Set `headline` to a string for automatic wrapping, or tune `posterLines` for the four-line sample composition. For permanent copy changes also review `pages/Home.tsx`, `pages/About.tsx`, `layouts/SiteLayout.tsx`, and `index.html` metadata. Update the signature artwork or leave it hidden. Replace the sample labels with factual content only after replacing the fictional entries.

### Images and fonts

The supplied portraits, editorial imagery and mockups are AI-generated sample artwork. Replace the files in `public/images/` with your own cleared assets as needed. Keep the filenames to reuse existing keys, or add a key and meaningful alt text in `src/data/images.ts` before referencing it. Use WebP, preferably around 3:2 for portfolio and journal assets, with the subject away from the edges for alternate crops. Test both full-width and mobile crops. Most images use native lazy loading; the main portrait and immediate covers receive higher priority.

After replacing project or journal artwork, run `npx playwright install chromium` once and then `node scripts/previews.mjs` before rebuilding. This refreshes the small 180px WebP derivatives in `public/previews/` used for filmstrips, search, and the reference picker. The generated key list is `src/data/previews.json`. These files ship with the template; you do not need to run the script for normal development or deployment.

For the homepage, provide square `portrait.webp` and `portrait-small.webp` images at 1254 and 720 pixels, respectively. The light treatment uses a white background with multiply blending. `portrait-dark.webp` and `portrait-dark-small.webp` are transparent versions for the dark background. If changing dimensions, update the intrinsic width, height and `srcSet` in `components/HeroSection.tsx` as well.

`orbit-front.webp` and `orbit-back.webp` are transparent stroke masks tinted with the selected accent. The back stroke follows the sample portrait silhouette; disable it or supply your own mask for a different subject. Photos imported in the builder use `portrait-edge.webp` and only the front stroke. `paper.webp` supplies the subtle print texture. Set `orbit: false` in `defaultProfile` to disable the stroke effect site-wide by default.

`src/index.css` imports Tailwind v4 and defines the `@theme` font names. The Tailwind Vite plugin is already configured. `styles/foundations.css` contains the local Fontsource `@font-face` declarations and light/dark variables. The display faces are Inter Tight and Inter, with Space Grotesk for small editorial details. To substitute another font, install its package or supply licensed WOFF2 files, update these declarations, and recheck the headline width. The shipped files use Latin subsets; include additional subsets for other scripts as needed.

Set the accent in `defaultProfile.accent`. `utils/appearance.ts` derives contrasting text colours, while `styles/foundations.css` defines the paper, surface, ink, border and muted colours. Keep `index.html` and `context/ThemeContext.tsx` theme colours aligned if changing the initial page background. CSS transitions and reveals respect `prefers-reduced-motion`.

## Data, forms and downloads

Preferences use JSON in `localStorage`, scoped to the browser and origin. The development and preview ports have independent storage. No account, cloud synchronization or tracking is involved.

| Key | Stored value |
| --- | --- |
| `foliox.profile` | Saved profile, contact information, links, accent, ink preference and optional optimized photo with framing data |
| `foliox.theme` | `light` or `dark`; the header toggle saves immediately |
| `foliox.featured` | Ordered featured project slugs |
| `foliox.favorites` | Favorite project slugs |
| `foliox.edits` | Client credit, publication date and skill percentage overrides |

If storage is blocked the site still works in memory and warns that changes are temporary. Use the reset confirmation to overwrite only FolioX preferences with the shipped defaults. Removing the five keys in browser settings also restores the current source defaults on reload. Do not store confidential material in this demo.

The inquiry form requires a name, email, service, budget, timeline and 20 to 1500 characters describing the project. Company is optional. **Start a similar project** on a case study preselects its service and adds that project as a reference. Visitors can pick up to three visual references, with favorites listed first. The form exposes accessible errors and shows a **demo confirmation only**. It never sends an email or writes the inquiry to storage. Visitors can download a text brief with links, print the illustrated brief, save it as PDF using the browser's print dialog, edit it, or start over. The separate email link opens the visitor's own mail client.

`components/DemoCV.tsx` and `utils/resume.ts` generate an offline, printable HTML sample from the current profile, accent, career data and selected projects. The default content fits an A4 page. Open the downloaded file in a browser and use Print to save as PDF. To distribute your own PDF, put it in `public/` and replace the generated action with a download link to that file.

Dialogs use native focus containment. Journal sharing uses the browser's share sheet when available. Project and article links and the contact email all support clipboard copying with a manual fallback.

## Verification

The included Playwright checks run against the **built** site. Rebuild after editing. Tests assume the supplied sample records and slugs.

```sh
npx playwright install chromium
npm run build
npx playwright test
```

The test runner starts a preview server on `127.0.0.1:4174`. On a minimal Linux installation you may need `npx playwright install --with-deps chromium`. For optional cross-engine testing, install Firefox and WebKit with Playwright and pass `--browser=all`.

Tests cover all public routes, images and internal destinations at 1440, 1280, 1024, 768, 390 and 360 pixels. Interaction checks include search shortcuts, filters, favorites, navigation, share/copy behavior, gallery zoom, reel playback and audio, inquiry references, demo downloads, form validation, portrait cropping, featured order, settings transfer, persistence and reset. Runtime font and library license texts are bundled in `public/third-party-notices.txt`.

Designed by PixelCoderStudio at Megamart."# foliox" 
