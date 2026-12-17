/**
 * Ad Expert — Visual Ad Agency
 * Brand tokens sampled from the logo (public/ad EXPERT png-01.png).
 *
 * Rules of use:
 * - `orange` is the logo orange. Use it for fills, accents on dark "stage"
 *   surfaces and large display text. Put ink text on orange fills.
 * - On white, orange text needs a deeper step to stay legible:
 *   `orangeDisplay` for large/bold headings (3.4:1), `orangeText` for body-size
 *   text and links (4.6:1).
 * - `ink` is the logo black: text, dark stage sections, primary surfaces.
 */
export const brand = {
  ink: '#161616',
  inkRaised: '#1F1F1F',
  inkLine: '#2E2E2E',
  inkMuted: '#3D3A36',

  orange: '#E59A27',
  orangeHover: '#F0AA3E',
  orangeDisplay: '#C77A0E',
  orangeText: '#AF6300',
  orangeSoft: '#FCEFDD',
  orangeWash: '#FEF8F0',

  paper: '#FFFFFF',
  sand: '#F6F4F1',
  sandLine: '#E7E2DA',

  /** The logo's projector beam, as a light source for dark stage sections. */
  beam: 'radial-gradient(ellipse 70% 90% at 100% 45%, rgba(229,154,39,0.34) 0%, rgba(229,154,39,0.12) 38%, rgba(229,154,39,0) 70%)',
  beamSoft:
    'radial-gradient(ellipse 60% 80% at 100% 0%, rgba(229,154,39,0.22) 0%, rgba(229,154,39,0) 65%)',
  stage: '#161616',
} as const;

/** Sx for a dark "stage" section lit by the logo's beam. */
export const stageSx = {
  bgcolor: brand.stage,
  backgroundImage: brand.beam,
  backgroundRepeat: 'no-repeat',
  color: '#fff',
} as const;

export default brand;
