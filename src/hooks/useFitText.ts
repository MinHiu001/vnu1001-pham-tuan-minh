import {useLayoutEffect, useRef} from 'react';

/**
 * Measures a single-line wordmark at a probe size and scales it to span its
 * container cleanly across all viewport widths without vw guesswork.
 */
export function useFitText<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const PROBE = 100;
    const fit = () => {
      el.style.fontSize = `${PROBE}px`;
      const styles = getComputedStyle(parent);
      const available =
        parent.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      const natural = el.offsetWidth;
      if (natural > 0 && available > 0) {
        // 0.975 buffer guarantees edge-to-edge fit with zero right-edge clipping across optical sizes
        el.style.fontSize = `${Math.floor(((PROBE * available) / natural) * 0.975 * 10) / 10}px`;
      }
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  return ref;
}
