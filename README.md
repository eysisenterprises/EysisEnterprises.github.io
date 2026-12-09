# Eysis Enterprises

A responsive company website built with vanilla JavaScript, Vite, GSAP, and Spline. No application framework or backend is needed.

## Run

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

`dist/` is the complete static production build. `.openai/hosting.json` connects it to the private Sites preview.

## Edit

- `index.html`: animated introduction and About.
- `src/content.js`: responsive scene selection.
- `src/main.js` and `src/style.css`: homepage motion, shared navigation, and base styling.
- `public/assets/`: font, contact icon, and static scene posters.

The header, mobile menu, and project inquiry link open WhatsApp.

## Motion and accessibility

The main 3D animation embeds the exact published scenes used by [Fragment](https://www.fragment.im/), rather than approximating the plates with CSS. There are different scene files below 810px, from 810px to 1199px, and from 1200px upward. Spline's viewer is pinned to `2.0.184` for compatibility with the current scene format.

- Desktop: `https://prod.spline.design/QzFYO-pwcQCbiF9t/scene.splinecode`
- Tablet: `https://prod.spline.design/jm2f-1D-xUTZN6UB/scene.splinecode`
- Phone: `https://prod.spline.design/PHP6Gm7o6Xu4ObTR/scene.splinecode`
- Viewer integration: [Spline's official documentation](https://viewer.spline.design/)

These reference assets are hosted by Spline and come from Fragment. Availability depends on the asset owner and Spline. Obtain the appropriate rights or replace them with an owned scene before public/commercial launch. No license is implied by this private prototype.

The website uses native scrolling. On the homepage, Spline's original hover action gently enlarges each plate in place and changes its sheen. The 3D canvas renders at up to 1.5× density within a 1920×1080 pixel budget while keeping the same layout and pointer coordinates. Reduced-motion visitors receive a static rendered poster. Pointer passthrough keeps the hero canvas interactive while links and text remain usable. Content remains visible if the 3D runtime fails.

## Image and font sources

- Manrope: [Google Fonts](https://fonts.google.com/specimen/Manrope). Font license is included in `public/assets/Manrope-OFL.txt`.
- Static 3D posters: screenshots of the reference Spline scenes, with the same ownership caveat above.

## Verification limits

Automated checks cover responsive scene boundaries, homepage sections, navigation anchors, and the WhatsApp destination. Real iOS Safari, Android hardware, and WhatsApp chat availability are not tested.
