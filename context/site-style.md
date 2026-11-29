# Site style — Quiet editorial

Site: https://nclcc.github.io. Next.js static export; content width max-w-4xl.

Current direction, refined 29 November 2026: a quiet, light editorial palette: clean ivory, eucalyptus used sparingly, and restrained brass. Editorial serif typography, measured whitespace, thin borders and minimal shadows. This supersedes the former saturated emerald treatment.

| Role | Light | Dark |
| --- | --- | --- |
| Page | #FCFBF8 | #22362F |
| Surfaces | #F1F4EF | #2E473E |
| Primary action | #386557 | #B87582 |
| Text | #24332F | #F8F8F3 |
| Secondary text | #586963 | #DCE6DB |
| Muted text | #7A8780 | #BFCFC1 |
| Homepage headline and Mandelbrot quote | #697255 | #E3CEA0 |
| Hero panel | #E8F0E8 | #294C3F |
| Brass details | #A77E4D | #D0B271 |

- The hero mark sits on a pale eucalyptus field in light mode and a muted green field in dark mode, without an outline. Keep it quiet and secondary to the copy.
- Cormorant Garamond editorial headings, Inter body and controls, Fira Code metadata.
- All non-body text uses the gold/yellow accent: headings, labels, metadata, navigation, links, controls and footer. Body paragraphs retain espresso/linen colouring. Light mode uses the deeper antique-gold counterpart for contrast.
- Explicit chart tokens: Bordeaux observed, sage counterfactual, transparent sage uncertainty bands. No chart has been added solely to display these tokens.
- The accessible header toggle remembers light/dark choice in localStorage as complexa-theme; without a saved choice, default to the light theme regardless of device preference. Render light on the server as well. Document this functional storage in the cookie notice.
- Keep the homepage contact compact and legal links visible. Respect reduced motion and keyboard focus.
- Preserve substantive copy, legal notices, CV download and navigation during visual changes. No liquid scroll effects have been added.

Voice: precise, concrete, affirmative. No hype. Complexa Labs is the brand; Nicolò Ciccarone is the person.

The fractal hero panel is borderless. Card and structural borders elsewhere remain thin. Primary Bordeaux buttons are deep enough for pale-yellow labels.

Use theme-aware primary text (--text-espresso) for the Complexa Labs wordmark, header navigation, theme icon, footer and homepage proof-card titles: espresso (#293426) in light mode and cream (#F0EBD5) in dark mode. Keep the light-mode logo dark enough to stand out against sage surfaces.

Header navigation links and the light/dark toggle icon match the wordmark in each theme; this overrides the general pale-yellow rule for non-body text.

Footer copyright, VAT details and legal navigation use the same theme-aware color as the header.

Mobile: 44px navigation and action targets, two-column homepage actions, larger proof-card titles, compact section spacing and wrapping footer. Validate at 320px and 375px as well as tablet/desktop widths.
