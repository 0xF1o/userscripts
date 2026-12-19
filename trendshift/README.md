# Trendshift Dark Mode

Dark theme for [trendshift.io](https://trendshift.io/) via Tampermonkey userscript.

**Note:** The theme darkens the main content area, sidebar, and cards effectively. Some small UI elements (logo box, repository icon squares) may remain light due to hardcoded styles or inline styling on the site. The overall experience is significantly improved for dark mode browsing.

## How to use

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser
   - Desktop: Chrome, Firefox, Edge, Safari
   - Android: Use Kiwi Browser (supports Chrome extensions) or Firefox with Tampermonkey add-on

2. Install the userscript:
   - Open `trendshift-dark.user.js` in your browser, or
   - Copy the contents and create a new script in Tampermonkey dashboard

3. Visit [trendshift.io](https://trendshift.io/) — it should now be dark

## Known limitations

Some elements resist dark theming due to inline styles or dynamic generation:
- Logo box (top-left)
- Small repository icon squares
- Some minor UI elements

The main content area, sidebar, and cards are fully dark.