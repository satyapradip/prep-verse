# Frontend decision · 29 December 2026

**Use Next.js App Router, React, strict TypeScript and static export.** This replaces the original Astro proposal. The user prefers Next.js, the selected components are React-based, and [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) lets us serve a prebuilt file for every public route. The practice screen can still use browser state. A server is unnecessary for this design review.

| Layer | Installed in the design study | Reason |
| --- | --- | --- |
| App | Next.js 16.5.3, React 19.3.1, TypeScript 5.9 | Typed routes and interactive UI with build-time rendering |
| Styling | CSS variables, scoped concept classes, responsive layouts | Compare typography, density and palettes before standardising tokens |
| Interaction | React Bits CountUp and Motion | Animated sample XP and minutes. Reduced-motion preference supported. |
| Graphics | Lucide React, original SVG artwork | Crisp illustrations without external image requests |
| Fonts | DM Sans, Space Grotesk and Fraunces via Fontsource | Local font assets, including offline build support |
| Build | npm lockfile, Next.js static export to `out/` | Portable output for the proposed Amplify deployment |

React Bits distributes individual source components through its [registry](https://www.reactbits.dev/get-started/installation). We installed [Count Up](https://www.reactbits.dev/text-animations/count-up) from the [TypeScript/CSS registry entry](https://reactbits.dev/r/CountUp-TS-CSS.json) in [components/CountUp.tsx](../components/CountUp.tsx) with its declared Motion dependency. See the [upstream notice](REACT-BITS-LICENSE.md). 21st.dev provided references and an offline design check. It has no runtime role.

## Local commands

Run commands from the repository root. Tested on Windows with Node 24 and npm 11. Substitute `npm` for `npm.cmd` on other platforms.

~~~powershell
npm.cmd ci
npm.cmd run dev
~~~

Open [localhost port 3000](http://localhost:3000/). For a production-style local preview stop the dev process, run `npm.cmd run typecheck`, `npm.cmd run build` and `npm.cmd start`. Open the URL printed by the server. Serving the exported files over HTTP is required for the Next.js assets.

## Phase 2 storage and offline support

Use [native IndexedDB](../lib/database.ts) for the single guest profile. The bounded record and token comparison fit one transaction. A wrapper library adds little here. Cache Storage, Web Locks, Web Crypto and a service worker handle the optional static pack. All assets and scripts are local. No new dependency, server runtime or subscription was added.

Run `npm.cmd run build` to generate `out/starter.json` and `out/prepverse-worker.js` after Next.js exports. Use a dedicated localhost port or HTTPS origin for offline installation. Use separate development and preview origins. See [test instructions](PHASE-2.md).

## Phase 3 delivery budget

[Typed modules](CONTENT.md) feed the existing static export. Search uses a small in-memory index of skill names and aliases. The full pack grew by 37,166 body bytes with the same 27 files. Keep the existing stack and dependencies. Reassess on-demand subject downloads before the 40-file or 1,300,000-byte limit is reached. [Measurements](PHASE-3.md) use decoded bodies on loopback. Hosting bills depend on real transfer and traffic.

## Phase 15 delivery

[Python](PYTHON.md) uses the same static Next.js export and seven optional compressed files. Offline installation stores 33,960 Python payload bytes. Local QA uses GIL-enabled CPython 3.14 with its standard library. Browser execution, packages, servers and account requirements are unchanged. [Measured sizes](PHASE-15.md#measurements).

## Phase 14 delivery

[Java](JAVA.md) uses seven optional static gzip assets, a compact local key index and the existing browser APIs. Development verification uses a JDK with javac --release 21. Neither a JVM nor an online compiler is part of the application. The starter measures 1,210,317 bytes in 21 files. [Measurements and reproduction](PHASE-14.md).

## Phase 13 delivery

Reuse static Next.js export, Cache Storage, Web Locks, native streams, IndexedDB and optional BroadcastChannel for [subject downloads](PHASE-13.md). The shell and each pack have individual measured sizes and integrity checks. The build and installer share static asset discovery. No additional package, runtime service or database.

## Phase 12 delivery

The existing static Next.js export, IndexedDB, Cache Storage and gzip path support [OS](PHASE-12.md) without an added runtime. Phase 12 used all 40 starter entries. Measure versioned subject downloads separately before expanding. Keep offline scoring independent of text availability.

## Phase 11 delivery

Native Node zlib produces [versioned gzip assets](../scripts/pack.mjs). Native DecompressionStream verifies and opens compressed skills in the optional starter. Static text remains available online. Verify with Node 24.14.1 and its built-in SQLite 3.51.2 for isolated author tests. No SQLite runtime in the site. No new dependency or service. [Measurements](PHASE-11.md).

## Phase 10 delivery

Keep Node 24, Next static export, local text, native Web Crypto, Cache Storage and IndexedDB. [Seven immutable files](../public/oop) total 101,289 bytes. Each has LF line endings and a compiled digest. The production app needs a secure context such as localhost or HTTPS for Web Crypto. Offline also requires modern module-capable browsers with Web Locks. The manifest excludes the unused legacy nomodule script and verifies all modern route assets. No third-party loader, interpreter, additional dependency or public hosting. Java checks use a local JDK only during author verification. [Measurements](PHASE-10.md).

## Phase 9 delivery

The first full export measured 1,326,685 bytes. [Display fonts](../app/display-fonts.css) retain the Latin variable faces of Space Grotesk and Fraunces. DM Sans retains all installed subsets. Other display glyphs use the configured system fallback. Revisit this decision for localisation. [The final export](PHASE-9.md) uses 22 files and 1,241,192 bytes without additional services or packages. Headroom is 58,808 bytes and 18 files. The workspace now loads more curriculum data. Measure route and pack sizes separately before expansion.

## Phase 8 coding delivery

[Code lab](PHASE-8.md) uses plain TypeScript transformations, React state, native controls, CSS and browser print. No compiler, interpreter, analytics or new libraries. Catalogue 8 leaves 58,620 bytes and 12 files of headroom. Keep the starter self-contained while it fits. Measure a future split against actual offline and startup costs before changing distribution.

## Phase 7 placement delivery

[The production export](PHASE-7.md) adds a diagnostic preset, read-only revision projection and print CSS with no new dependencies or services. Catalogue 7 leaves 93,943 bytes and 12 files in the starter budget. Measure the actual pack before adding DSA content.

## Phase 6 company delivery

The same static export supports local search, employer source metadata, offline rehearsal and the existing IndexedDB grading transaction. No new package or remote service. Catalogue 6 has 132,834 bytes and 12 files left in the starter budget. [Measurements and rollback](PHASE-6.md).

## Phase 5 practice delivery

The [measured export](PHASE-5.md) keeps one local starter, catalogue 5, with 172,916 bytes and 12 files of headroom. No additional runtime dependencies or services. Keep optional future company material outside the starter if measured size requires it. Preserve offline usability for every installed path.

## Phase 4 mock delivery

The [mock builder and report](PHASE-4.md) use the existing workspace bundle, native controls, IndexedDB and client-side TypeScript. No new dependency. The starter includes the entire flow in 34 files within budget. Browser tests require Chrome and the existing Playwright CLI with an isolated local profile. No hosted backend is needed.

## Baseline checks

Run `npm.cmd run check` with Node 24. This covers Node's built-in SQLite for disposable author-owned fixtures, strict type checks, static export, metadata and pack verification. Use the [catalogue](../lib/catalogue.ts) and [legacy state decoder](../lib/storage.ts) to preserve original IDs. Browser tests run separately.

## Constraints

- List every concept slug in `generateStaticParams`. Server actions, request-time rendering and server-only secrets have no role in this export.
- Keep the design review marked noindex. Publish study pages separately after naming and review.
- The selected workspace combines the five concepts. Shared study logic lives in `lib/`. The comparison routes remain separate. Keep the archive out of the eventual public release unless it serves a student need.
- Future storage, editing, testing and deployment choices are in [Architecture](ARCHITECTURE.md). Dexie, SQL runtime, AI APIs, accounts and a deployed backend are outside the installed gallery.
