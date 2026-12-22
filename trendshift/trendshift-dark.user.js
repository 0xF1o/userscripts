// ==UserScript==
// @name         Trendshift Dark Mode
// @namespace    https://trendshift.io
// @version      1.5
// @description  Dark theme for trendshift.io
// @match        https://trendshift.io/*
// @grant        none
// @run-at       document-start
// @updateURL    https://github.com/0xF1o/userscripts/raw/refs/heads/main/trendshift/trendshift-dark.user.js
// @downloadURL  https://github.com/0xF1o/userscripts/raw/refs/heads/main/trendshift/trendshift-dark.user.js
// ==/UserScript==

const css = `:root, html, body {
  --background: 234 20% 8% !important;
  --foreground: 234 10% 90% !important;
  --card: 234 18% 11% !important;
  --card-foreground: 234 10% 90% !important;
  --popover: 234 18% 11% !important;
  --popover-foreground: 234 10% 90% !important;
  --secondary: 234 20% 15% !important;
  --secondary-foreground: 234 40% 75% !important;
  --muted: 234 15% 16% !important;
  --muted-foreground: 234 10% 55% !important;
  --accent: 234 30% 18% !important;
  --accent-foreground: 234 40% 80% !important;
  --border: 234 15% 20% !important;
  --input: 234 15% 20% !important;
  --ring: 234 50% 58% !important;
  --band: 234 18% 10% !important;
  --resting: 234 15% 16% !important;
  --ranked: 234 30% 22% !important;
  --drawer: 234 20% 12% !important;
  --drawer-foreground: 234 10% 85% !important;
  --drawer-muted: 234 10% 55% !important;
  --drawer-border: 234 15% 22% !important;
  --drawer-chip: 234 20% 15% !important;
  --drawer-chip-foreground: 234 40% 75% !important;
  --sponsor-ground: 234 42% 11% !important;
  --sponsor-lift: 234 40% 17% !important;
  --sponsor-tint: 234 30% 18% !important;
}

body {
  background: hsl(var(--background)) !important;
  color: hsl(var(--foreground)) !important;
}

.bg-background, .bg-card, .bg-popover {
  background-color: hsl(var(--background)) !important;
}

.bg-secondary, .bg-muted, .bg-field, .bg-accent {
  background-color: hsl(var(--muted)) !important;
}

.bg-primary {
  background-color: hsl(234 50% 58%) !important;
}

/* Fix logo and icon containers */
header a[href="/"] > div,
header img,
a[href="/"] img,
[class*="logo"] {
  background-color: transparent !important;
}

/* Repository icon squares */
[class*="h-5"][class*="w-5"][class*="bg-"] {
  background-color: hsl(var(--muted)) !important;
}

/* Featured card icons */
section[class*="bg-card"] img,
section[class*="bg-card"] svg {
  filter: brightness(0.9);
}

/* Any remaining white backgrounds on buttons/inputs */
button:not([class*="primary"]):not([class*="accent"]) {
  background-color: hsl(var(--muted)) !important;
}

input {
  background-color: hsl(var(--muted)) !important;
  color: hsl(var(--foreground)) !important;
}

/* Repo icon squares (A.group > DIV.flex) */
a.group > div.flex,
a[class*="group"] > div[class*="flex"] {
  background-color: hsl(var(--muted)) !important;
}

/* Segment thumb/toggle */
.bg-muted > .pointer-events-none,
[class*="segment"] .pointer-events-none {
  background-color: hsl(var(--background)) !important;
}

/* Main content area */
main,
.bg-field {
  background-color: hsl(var(--background)) !important;
}

/* Body override */
body[class*="variable"] {
  background-color: hsl(var(--background)) !important;
}

/* Nuclear option: catch any remaining white/light elements */
[style*="background"] {
  background-color: hsl(var(--muted)) !important;
}

/* Small icon/avatar containers */
div[class*="h-"][class*="w-"][class*="rounded"] {
  background-color: hsl(var(--muted)) !important;
}

/* SVG icons - make them visible on dark */
svg {
  filter: brightness(1.2);
}

/* Logo area specifically */
nav a svg,
header svg,
[class*="nav"] svg {
  filter: brightness(1.5) !important;
}

/* Images with white backgrounds - add dark bg and slight invert */
img {
  background-color: hsl(var(--muted)) !important;
  border-radius: 4px;
}

/* Repository icon squares - force dark */
section a div[class*="h-"][class*="w-"] {
  background-color: hsl(var(--muted)) !important;
}

/* Hide broken/empty image placeholders */
img:not([src]):not([srcset]),
img[src=""] {
  display: none !important;
}

/* Fix "Visit GitHub" button and other colored buttons */
a[class*="bg-violet"],
a[class*="bg-sky"],
a[class*="bg-blue"],
button[class*="bg-violet"],
button[class*="bg-sky"],
button[class*="bg-blue"] {
  background-color: hsl(var(--muted)) !important;
  color: hsl(var(--foreground)) !important;
}

/* Hide advertise links */
a[href*="advertise"] {
  display: none !important;
}

/* Fix buttons using bg-foreground (becomes light in dark mode) */
button.bg-foreground,
a.bg-foreground {
  background-color: hsl(var(--muted)) !important;
  color: hsl(var(--foreground)) !important;
}

/* Sponsored ads: mobile sponsor strip, inline promoted rows, Featured sidebar card.
   The utm pattern also catches sponsor cards whose anchors lack rel=sponsored. */
main > div.sticky:has(a[rel~="sponsored"]),
main > div.sticky:has(a[href*="utm_source=trendshift"]),
div:has(> a[rel~="sponsored"]),
div:has(> a[href*="utm_source=trendshift"]),
[data-slot="surface"]:has(a[rel~="sponsored"]),
[data-slot="surface"]:has(a[href*="utm_source=trendshift"]),
section:has(a[rel~="sponsored"]),
section:has(a[href*="utm_source=trendshift"]),
aside:has(a[rel~="sponsored"]),
aside:has(a[href*="utm_source=trendshift"]),
a[rel~="sponsored"],
a[href*="utm_source=trendshift"] {
  display: none !important;
}`

const style = document.createElement("style");
style.textContent = css;
document.documentElement.appendChild(style);

// Header AND footer logos are <img>s (Next.js image optimizer) whose SVG fills are tuned for the light theme: dark glyphs (#141414-#1a1a1a) vanish on dark, leaving only the #fcfcfc marks. Poll for the hydrated imgs, repaint dark fills light, swap to data-URIs. Accent #6670cc stays; #fcfcfc letter counters (e/d holes) become transparent so the page bg shows through.
let logoTries = 0;
const repaintLogo = (img) => { img.dataset.tobyRepainted = "1"; fetch(img.src).then((r) => r.text()).then((t) => { img.srcset = ""; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(t.replace(/fill="#1[0-9a-f]{5}"/gi, 'fill="#e2e2e8"').replace(/fill="#fcfcfc"/gi, 'fill="none"')); }).catch(() => { delete img.dataset.tobyRepainted; }); };
const logoPoll = setInterval(() => { if (++logoTries > 30) return clearInterval(logoPoll); const imgs = [...document.querySelectorAll('a[href="/"] img, img[src*="trendshift"]')].filter((img) => img.src && !img.dataset.tobyRepainted); imgs.forEach(repaintLogo); if (!imgs.length && document.querySelector('img[data-toby-repainted]')) clearInterval(logoPoll); }, 300);
