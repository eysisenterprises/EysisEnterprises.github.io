import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sceneForWidth } from './content.js';
import { limitSceneResolution } from './scene-resolution.js';

gsap.registerPlugin(ScrollTrigger);
// Let entrance animations finish on schedule even while the 3D renderer initializes.
gsap.ticker.lagSmoothing(0);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const scene = document.querySelector('#scene');
const mount = document.querySelector('#scene-mount');
let viewer;
let currentScene;
let sceneRequest = 0;

function revealHome() {
  if (document.documentElement.dataset.opening === 'loading') {
    document.dispatchEvent(new Event('home-ready'));
  }
}

// shortcut: the exact reference animation uses its published Spline assets; replace with an owned scene before public commercial use.
async function loadScene() {
  const request = ++sceneRequest;
  if (viewer) { viewer.unload(); viewer.remove(); viewer = null; }
  scene.classList.remove('ready');
  currentScene = sceneForWidth(innerWidth);
  if (reducedMotion.matches) {
    revealHome();
    return;
  }
  try {
    await import(/* @vite-ignore */ 'https://cdn.spline.design/@splinetool/viewer@2.0.184/build/spline-viewer.js');
    if (request !== sceneRequest) return;
    viewer = document.createElement('spline-viewer');
    viewer.setAttribute('unloadable', '');
    viewer.setAttribute('url', `https://prod.spline.design/${currentScene}/scene.splinecode`);
    viewer.addEventListener('load-complete', event => {
      const loadedViewer = event.currentTarget;
      if (request !== sceneRequest) {
        loadedViewer.unload();
        return;
      }
      limitSceneResolution(loadedViewer, devicePixelRatio);
      scene.classList.add('ready');
      revealHome();
    });
    const showPoster = () => {
      if (request === sceneRequest) scene.classList.remove('ready');
    };
    viewer.addEventListener('load-start', showPoster);
    viewer.addEventListener('unload', showPoster);
    viewer.addEventListener('splineerror', () => {
      if (request !== sceneRequest) return;
      showPoster();
      revealHome();
    });
    mount.replaceChildren(viewer);
  } catch {
    // The static scene remains visible when WebGL or the external runtime is unavailable.
    if (request !== sceneRequest) return;
    scene.classList.remove('ready');
    revealHome();
  }
}

if (scene) {
  loadScene();
  let resizeTimeout;
  addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (sceneForWidth(innerWidth) !== currentScene) loadScene();
      else limitSceneResolution(viewer, devicePixelRatio);
    }, 180);
  });
  reducedMotion.addEventListener('change', loadScene);
}

reducedMotion.addEventListener('change', () => setupMotion());

let motionContext;
function setupMotion(animateHero = false) {
  motionContext?.revert();
  if (reducedMotion.matches) return;
  motionContext = gsap.context(() => {
    if (scene && animateHero) {
      gsap.from('.line > span', { yPercent: 110, duration: 1.15, stagger: .13, ease: 'power3.out', delay: .15 });
      gsap.from('.hero-enter', { opacity: 0, y: 15, duration: 1, stagger: .15, delay: .5, ease: 'power2.out' });
    }
    gsap.utils.toArray('.reveal').forEach(element => gsap.from(element, {
      y: 26, opacity: 0, duration: .9, ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 92%', once: true },
    }));
  });
}
const opening = document.documentElement.dataset.opening;
if (opening === 'loading') {
  document.addEventListener('home-ready', () => setupMotion(true), { once: true });
} else {
  setupMotion(opening !== 'complete');
}
document.fonts.ready.then(() => ScrollTrigger.refresh());

const menu = document.querySelector('#mobile-menu');
const menuButton = document.querySelector('.menu-toggle');
menuButton.addEventListener('click', () => { menu.showModal(); menuButton.setAttribute('aria-expanded', 'true'); });
menu.querySelector('.menu-close').addEventListener('click', () => menu.close());
menu.addEventListener('close', () => menuButton.setAttribute('aria-expanded', 'false'));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.close()));
matchMedia('(min-width: 810px)').addEventListener('change', event => { if (event.matches) menu.close(); });
