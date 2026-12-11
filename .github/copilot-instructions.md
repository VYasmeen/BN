# Bloom NOW Repository Instructions

## Project snapshot

Bloom NOW is a React 18 + Vite 5 single-page application for discovering mental health
services. It uses Tailwind CSS and is deployed as a PWA. Supabase is used for optional
authentication and live critical-helpline data; most listings and education content are
currently backed by mock data in `src/data/mockOrganisations.js`.

## Setup and commands

Install dependencies and start the default Vite server:

```bash
npm install
npm run dev
```

The dev server uses port 5173 unless that port is unavailable.

For Supabase-backed authentication and helpline data, copy
`.env.local.example` to `.env.local` and set:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

The app remains usable without these variables. In that mode, Supabase features are
unavailable and `src/constants/helplines.js` is used as the local fallback.

Build and preview:

```bash
npm run build
npm run preview
```

Tests use Node's built-in test runner; there is no separate test package or npm test script.
Run the full suite with:

```bash
node --test
```

Run one test file:

```bash
node --test tests/search-organisations.test.js
```

Run one named test:

```bash
node --test --test-name-pattern="searching for a city" tests/search-organisations.test.js
```

There is currently no lint script or configured lint tool.

## Architecture

- `src/main.jsx` mounts `App` and manages PWA/service-worker registration.
- `src/App.jsx` owns the in-memory navigation state and Supabase auth session. It renders
  Search, Directory, Education, Profile, and Admin views instead of using a router.
- `src/pages/` contains top-level screens.
- `src/components/OrgCard.jsx` is the shared organisation card and expects snake_case fields
  such as `cost_type`, `short_desc`, `website_url`, `modalities`, and `languages`.
- `src/lib/searchOrganisations.js` implements text matching and multi-filtering.
  Search matching normalizes underscores to spaces and permits one-character typo edits for
  queries of at least five characters.
- `src/lib/supabaseClient.js` creates the optional Supabase client. Consumers must guard
  against `supabase === null`.
- `src/constants/helplines.js` is the offline critical-helpline fallback.
- `public/sw.js` provides the PWA cache; `src/main.jsx` deliberately unregisters Bloom
  service workers and clears their cache in development.
- `docs/supabase-schema.sql` and `docs/supabase-schema-v2.sql` are database setup scripts.
  Prefer the v2 schema when working with the expanded organisation, verification,
  education, profile, bookmark, and rating tables.

## Data and integration conventions

- Organisation records are currently defined in `src/data/mockOrganisations.js`. Search,
  Directory, and Admin initialize from this shared mock data.
- Preserve the existing organisation field shape when updating mock data or adapting
  Supabase rows. Arrays include `modalities`, `languages`, and `contacts`; availability
  may be represented by an `availability.notes` object.
- Region, type, cost, modality, and language values are lowercase machine keys with
  underscores where needed (for example `north_america`, `sliding_scale`, `in_person`,
  and `support_group`). UI labels and icons are presentation concerns kept in the page or
  shared card component.
- Supabase auth uses magic-link OTP through `signInWithOtp`. Auth state is checked through
  `getUser()` and `onAuthStateChange()`.
- Admin add, verify, profile, and bookmark operations are currently local/demo behavior;
  do not imply database persistence unless the relevant Supabase table and mutation are
  implemented.
- The HelplineBar attempts to load active India-region rows from `helplines_critical`, but
  it must keep rendering the local fallback if credentials are absent or the request fails.

## UI conventions

- Use Tailwind utilities and the custom `olive`, `blush`, and `rose` palettes from
  `tailwind.config.js`.
- Helpline and crisis information is safety-critical. Keep the sticky red helpline affordance
  visible on full-page views and preserve fallback behavior.
- Organisation discovery UI should use `OrgCard` rather than duplicating card markup.
- Keep service controls and status copy accessible: preserve visible labels, form labels,
  button states, and `target="_blank"`/`rel="noopener noreferrer"` external-link behavior.
