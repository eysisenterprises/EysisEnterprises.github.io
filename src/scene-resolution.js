const PIXEL_BUDGET = 1920 * 1080;
const MAX_PIXEL_RATIO = 1.5;

export function limitSceneResolution(viewer, devicePixelRatio) {
  // shortcut: the pinned viewer has no public resolution setting; recheck this adapter when upgrading Spline.
  const app = viewer?._spline;
  const renderer = app?._renderer;
  if (!renderer?.getPixelRatio || !renderer.setPixelRatio) return;

  const canvas = app.canvas;
  const { clientWidth, clientHeight } = canvas;
  const pixelArea = clientWidth * clientHeight;
  if (!pixelArea) return;

  // Keep the canvas at its CSS size so the camera and pointer coordinates stay aligned.
  const ratio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO, Math.sqrt(PIXEL_BUDGET / pixelArea));
  if (renderer.getPixelRatio() === ratio) return;

  renderer.setPixelRatio(ratio);
  // WebGL can keep its old drawing buffer until Spline forces a resize.
  if (canvas.width !== Math.floor(clientWidth * ratio) || canvas.height !== Math.floor(clientHeight * ratio)) {
    app._resize?.(true);
  }
  app.requestRender();
}
