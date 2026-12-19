// ==UserScript==
// @name         Trendshift Dark Mode
// @namespace    https://trendshift.io
// @version      1.1
// @description  Dark theme for trendshift.io
// @match        https://trendshift.io/*
// @grant        none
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
[style*="background"],
[style*="bg-"] {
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

/* Sponsor images - invert to make white dark */
img[src*="sponsor"] {
  filter: invert(1) hue-rotate(180deg) !important;
}

/* Any bg-background containers */
.bg-background {
  background-color: hsl(var(--muted)) !important;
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

/* Hide sponsored/featured sidebar and advertise links */
aside[class*="hidden"][class*="lg:block"],
aside[class*="flex"][class*="flex-col"] {
  display: none !important;
}

a[href*="advertise"] {
  display: none !important;
}

/* Fix buttons using bg-foreground (becomes light in dark mode) */
button.bg-foreground,
a.bg-foreground {
  background-color: hsl(var(--muted)) !important;
  color: hsl(var(--foreground)) !important;
}

/* Hide Featured section on repo pages */
div.mt-6.hidden.lg:block,
section.group\\/band {
  display: none !important;
}`

const style = document.createElement("style");
style.textContent = css;
document.documentElement.appendChild(style);

// Hide sponsored content (Featured sections, rel="sponsored" links, etc.)
function hideSponsoredContent() {
  // Hide any element containing "Featured" label
  document.querySelectorAll('*').forEach(el => {
    if (el.textContent?.trim() === 'Featured' || el.textContent?.includes('Featured')) {
      const container = el.closest('section, div[class*="card"], div[class*="band"], div[class*="banner"], aside');
      if (container && container.offsetHeight > 0) {
        container.style.display = 'none';
      }
    }
  });
  
  // Hide any container with rel="sponsored" links
  document.querySelectorAll('a[rel*="sponsored"]').forEach(link => {
    const container = link.closest('section, div, aside');
    if (container) {
      container.style.display = 'none';
    }
  });
  
  // Hide known sponsor names
  const sponsors = ['Bifrost', 'Busbar'];
  document.querySelectorAll('*').forEach(el => {
    if (sponsors.some(name => el.textContent?.includes(name))) {
      const container = el.closest('section, div[class*="card"], div[class*="band"]');
      if (container && container.offsetHeight > 0 && container.offsetHeight < 300) {
        container.style.display = 'none';
      }
    }
  });
}

// Run after page loads and also watch for dynamic content
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(hideSponsoredContent, 500));
} else {
  setTimeout(hideSponsoredContent, 500);
}

// Watch for dynamically loaded content
const observer = new MutationObserver(() => hideSponsoredContent());
observer.observe(document.body, { childList: true, subtree: true });