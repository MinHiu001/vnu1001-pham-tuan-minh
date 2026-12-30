import Lenis from 'lenis';

/**
 * Single requestAnimationFrame loop for the entire page.
 * Lenis advances first, then each scroll-driven subscriber reads its rect
 * and writes styles/uniforms directly without triggering React state updates.
 */

type Tick = (time: number) => void;

const subscribers = new Set<Tick>();
let lenis: Lenis | null = null;

export function startScroll(reducedMotion: boolean): () => void {
  if (!reducedMotion) {
    lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
  }

  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function onFrame(fn: Tick): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

export function scrollToTop(immediate = false) {
  if (lenis) {
    lenis.scrollTo(0, {immediate});
  } else {
    window.scrollTo({top: 0, behavior: immediate ? 'auto' : 'smooth'});
  }
}

export function scrollToElement(selector: string) {
  const target = document.querySelector<HTMLElement>(selector);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, {duration: 1.2, offset: -80});
  } else {
    target.scrollIntoView({behavior: 'smooth'});
  }
}
