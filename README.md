# Bookbloom — React + Bootstrap Online Bookstore (frontend only)

## Run it
1. Install Node.js 18+ (https://nodejs.org)
2. In this folder run:  `npm install`  then  `npm run dev`
3. Open http://localhost:5173   (production build: `npm run build`)

No backend, no SQL. Cart, wishlist, orders, reviews, points, theme and login live in localStorage.
Book covers are the real cover photos from Open Library (internet needed). Each cover tries the ISBN first, then looks the book up by title + author, and only then shows a generated cover.
Catalogue data: `src/data/books.js` (100 real books, exactly 10 in each of the 10 categories).

## Features (inspired by Bookswagon, Myntra, Meesho)
**Navigation:** announcement bar, delivery PIN selector, sticky navbar, mega menu (genres, authors, featured book),
live search with suggestions, recent searches and voice search, favourites drawer, cart drawer, account menu, dark mode,
4 colour looks (Sunset / Midnight / Ocean / Forest), mouse-effects switch.
**AI assistant ("Ask AI"):** chat widget with typing animation, quick-reply chips, voice input, inline book cards with
Add / View buttons. Understands genres, budgets ("fantasy under ₹400"), short/long reads, authors, "similar to…",
coupons, shipping, returns, rewards, "track my order" and "add <book> to cart". It runs on-device (`src/ai/engine.js`).
To use a real LLM, replace `respond()` in `AIAssistant.jsx` with a `fetch` to your own backend.
**Home:** hero with 3D book, circular category row, coupon cards (copy code), flash sale with countdown + stock bars,
horizontal rails (bestsellers, new releases, recommended, recently viewed), bookshelf categories, mood matchmaker,
combo offers, authors, shop by budget, Bloom Club rewards ring, testimonials, FAQ, newsletter.
**Shop:** filters (category, author, format, price, rating, in-stock), sort, grid/list view, infinite scroll,
active-filter chips, compare up to 3 books, quick view, mobile filter drawer.
**Book page:** cover / 3D view, format (paperback/hardcover) pricing, buy now, stock warnings, notify-me,
live viewers, offers box, PIN delivery check, frequently-bought-together, reviews with rating histogram + helpful votes +
verified badge, Q&A, share (copy / WhatsApp), sticky add-to-cart bar, related and by-author rails.
**Cart & checkout:** quantity, save for later, coupon chips, gift wrap, reward points, free-shipping bar,
card / UPI / COD with live validation, confetti on success.
**After purchase:** live order tracker (steps advance every 10 s in the demo), order history, reward points.
**Gamification & trust:** Spin & Win daily coupon wheel, "someone just bought" popups, email-OTP demo login (OTP: 1234).
**Polish:** opening book preloader, a "reading lamp" mouse effect (a warm golden light follows the cursor, tiny real book covers tumble out as you move, it turns into a bookmark on clickable things, shows "View" over covers, and a click fans out a burst of books; switch it off from the palette menu), real covers floating in the empty side margins of wide screens, a scrolling cover wall, floating letters, typewriter, count-up, scroll reveals, skeleton loaders,
scroll progress bar, back-to-top, toasts, reduced-motion support.

## Concepts used (what to study)
**HTML5:** semantic tags (header, nav, main, section, article, aside, footer), forms and validation attributes, ARIA labels,
skip link, meta viewport, SVG (inline icons, wave dividers, text on a path), canvas.
**CSS3:** variables (theming + 4 palettes), Flexbox, Grid, media queries (responsive), transitions, keyframe animations,
transforms and 3D (perspective, preserve-3d), pseudo-elements, gradients (linear, radial, conic), clip-path,
backdrop-filter, `color-mix()`, scroll-snap, sticky/fixed positioning, `:has`-free selectors, writing-mode (shelf spines),
text-stroke, `prefers-reduced-motion`, dark mode via `data-theme`.
**JavaScript (ES6+):** modules, destructuring, spread, arrow functions, array methods (map/filter/reduce/sort),
template literals, closures, async timers, regular expressions (AI intents), classes (ErrorBoundary), localStorage,
IntersectionObserver, requestAnimationFrame, Web Animations API, Clipboard API, Web Speech API, Intl.NumberFormat, Date.
**React 18:** components and props, JSX, hooks (useState, useEffect, useRef, useMemo, useCallback, useContext, memo),
custom hooks (`hooks.js`), Context API (global store), React Router v6 (nested params, query strings, HashRouter),
`React.lazy` + `Suspense` (code splitting), Error Boundary, controlled forms, conditional rendering, lists + keys,
lifting state, portals (via React-Bootstrap modals/offcanvas).
**Bootstrap 5.3 / React-Bootstrap:** grid (Container/Row/Col), Navbar, Dropdown, Offcanvas, Modal, Tabs, Accordion,
Carousel, Breadcrumb, Form controls and validation, utility classes, Bootstrap Icons, theme overrides with CSS variables.
**Tooling:** Vite, npm scripts, production build with automatic code splitting.

## Structure
src/components (UI widgets), src/pages (routes), src/context (store), src/ai (assistant), src/data (books, reviews),
src/hooks.js, src/styles.css
