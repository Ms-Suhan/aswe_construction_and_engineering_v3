# Location Globe (plain React + JavaScript, no Tailwind, no shadcn)

## Files

Put all five files together in one folder in your project:

```
src/
  components/
    globe/
      LocationGlobe.jsx   ← the 3D globe
      LocationGlobe.css   ← all the styling (plain CSS)
      GlobeSection.jsx    ← ready-made section: heading + globe
      globeLocations.js   ← YOUR list of places (edit this one)
      landDots.js         ← pre-made map dots (don't edit)
```

## Step 1: Install the packages

Open a terminal in your project folder (where `package.json` is) and run:

```bash
npm i three
```

That's the only package needed. It works with React 18 and 19.

**Updating from the earlier version?** Delete the old `globe` folder first, then remove the packages it needed:

```bash
npm uninstall three-globe @react-three/fiber @react-three/drei world-atlas topojson-client h3-js
```

## Step 2: Copy the files

Create the folder `src/components/globe/` and put the five files in it.

## Step 3: Show it on a page

In whichever page should show the globe (for example `src/App.jsx`):

```jsx
import GlobeSection from "./components/globe/GlobeSection";

function App() {
  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      {/* ...your other sections... */}
      <GlobeSection />
    </div>
  );
}

export default App;
```

Fix the import path if your page is in a different folder.
For example, from `src/pages/Home.jsx` it is `../components/globe/GlobeSection`.

It's styled to match the ASWE black-and-gold theme, so place it on a dark section. The heading and labels use your website's own font automatically.

Change the heading text like this (wrap a word in `lg-gold` to make it gold):

```jsx
<GlobeSection
  title={<>Projects Across <span className="lg-gold">India.</span></>}
  subtitle="We Build Structures, India Stands On."
/>
```

## Changing colours

- **Labels, heading and borders:** edit the three variables at the top of `LocationGlobe.css` (`--lg-gold`, `--lg-gold-light`, `--lg-card-bg`).
- **The globe itself:** edit `defaultTheme` near the top of `LocationGlobe.jsx` (globe, dots, glow and pin colours).
- **One city in a different colour:** add `color: "#3b82c4"` to it in `globeLocations.js`. This blue matches the blue in your logo.

## Step 4: Run it

```bash
npm run dev
```

Open the page. The globe's code only downloads when the visitor scrolls near it, so the rest of the page loads at full speed.

---

## Adding a new place

Open `globeLocations.js` and add one line inside the list:

```js
{ id: "jaipur", name: "Jaipur", label: "50+ people", lat: 26.9124, lng: 75.7873 },
```

- **id**: any unique word
- **lat / lng**: on Google Maps, right-click the city, then click the numbers at the top to copy them
- **labelPosition** (optional): `"top"` (default), `"bottom"`, `"left"` or `"right"`. Use it when two cities' labels overlap.
- **color** (optional): e.g. `color: "#f97316"` gives that city an orange pin and text

Save the file, and the page updates.

## Using the globe on its own (without the section)

```jsx
import LocationGlobe from "./components/globe/LocationGlobe";
import { globeLocations } from "./components/globe/globeLocations";

<div style={{ maxWidth: 600 }}>
  <LocationGlobe
    locations={globeLocations}
    cameraDistance={240}              // smaller = more zoomed in (default 300)
    initialView={{ lat: 22, lng: 78 }} // where it opens (default: India)
    autoRotate={true}
    autoRotateSpeed={0.4}
    theme={{ pinColor: "#f0cf8e", landColor: "#e2c286" }}
  />
</div>
```

The globe takes the full width of whatever holds it and stays square, so control its size with the parent's width.

Theme settings you can change: `globeColor`, `landColor`, `landOpacity` (0–1), `atmosphereColor`, `pinColor`.

## Common problems

| Problem | Fix |
|---|---|
| `Failed to resolve import "three"` | Run `npm i three` |
| Error about `three-globe`, `@react-three/...` or `h3-js` | An old file is still in your project. Delete the old `globe` folder and copy the new files in |
| Blank space where the globe should be | Its parent has no width. Give it e.g. `style={{ width: "100%", maxWidth: 600 }}` |
| Labels overlap | Set `labelPosition` on one of the cities |
| Still slow on a weak phone | Make the globe smaller: in `LocationGlobe.css`, change `.lg-section-globe { max-width: 640px; }` to e.g. `450px`, so there are fewer pixels to draw |

## Why it's fast

- Map dots are pre-computed in `landDots.js` instead of being calculated in the browser.
- All ~10,000 dots are drawn in one go (one GPU call) instead of ~180 separate country shapes.
- Only one library (`three`), so there's much less JavaScript to download.
- The globe stops animating when it's scrolled off-screen or the tab is hidden.
- Screen resolution is capped on high-density (retina) displays.
