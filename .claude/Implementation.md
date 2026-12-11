# Bloom NOW — Technical Implementation Notes

## What this change does

This work updates the existing Bloom NOW website; it does not create a new application from scratch. The app is a React 18 single-page application built with Vite 5 and styled with Tailwind CSS.

- The default view is now a responsive landing page with gentle motion and no search filters.
- A React navigation bar switches between Home, Learn, Support, Search, and Contribute without reloading the page.
- Support presents exactly three responsive organisation cards using a shared `OrgCard` component.
- Search remains available as a separate view so its existing filters are preserved.
- The contributor form prepares an email addressed to `bloomnowofficial@gmail.com`. It does not submit or store data on a server; the visitor must send the prepared email.

## Main code structure

| Path | Responsibility |
| --- | --- |
| `src/main.jsx` | Mounts the React app and manages service-worker registration. |
| `src/App.jsx` | Owns the current view and authentication state; renders navigation and page components. |
| `src/pages/Home.jsx` | Landing page and entry points to support, education, and contributing. |
| `src/pages/Directory.jsx` | Renders the three featured support cards and the emergency-services disclaimer. |
| `src/pages/Search.jsx` | Preserves the wider multi-filter search experience. |
| `src/pages/Contributors.jsx` | Contributor information and email-draft form. |
| `src/components/OrgCard.jsx` | Reusable organisation card with website and verified phone actions. |
| `src/data/featuredOrganisations.js` | Three featured services and their official contact-source URLs. |
| `src/components/HelplineBar.jsx` | Sticky crisis-support affordance, retaining its local fallback behavior. |
| `src/index.css` | Global typography, focus styles, motion, and reduced-motion behavior. |

The app uses React state in `App.jsx` for view changes rather than a URL router. Existing sign-in and Supabase behavior remains optional; browsing works without Supabase credentials.

## Organisation and contributor data

The featured cards are iCALL, Mind, and Samaritans. Their displayed contact numbers and website links were checked against the organisations' official websites. The cards use a shared React component, render three columns on desktop, and adapt to fewer columns on smaller screens. The copy distinguishes listening/support services from emergency response.

The wider search data in `src/data/mockOrganisations.js` remains sample data. The interface labels it as unverified and does not present its sample phone numbers or website links as verified actions. The featured cards are separate from that sample dataset.

The contributor form builds a `mailto:` link with the visitor's entered fields. It explicitly tells visitors that their email app must send the message and that the website does not store it. Submissions are intended to be reviewed before publication.

## Branding and PWA

The supplied source logo remains at `.claude/image.png`. An enhanced copy at `public/bloom-now-logo.png` has transparent corners and mild sharpening/contrast adjustment; resized 192px and 512px copies are used by the PWA manifest. The navigation and landing page use the logo.

The site theme and manifest use the sage palette. The service-worker cache was versioned to `bloom-now-v2`, configured to activate promptly, and includes the logo assets so older cached pages and branding are replaced.

## Run and verify locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`. For a production build and test run:

```bash
npm run build
node --test
```

The redesign was verified with the production build, all 7 Node tests, a service-worker syntax check, and local HTTP checks for the app and logo assets. No hosted deployment was performed.
