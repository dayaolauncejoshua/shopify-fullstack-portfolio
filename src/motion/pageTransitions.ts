import { createBrandLoader } from './brandLoader';

// One set of document-lifetime listeners for Astro's routed document.
export function initPageTransitions() {
  const loader = createBrandLoader();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let keyboard = false, sequence = 0;
  void loader.initial();
  document.addEventListener('click', event => { keyboard = event.detail === 0; }, { capture: true });
  document.addEventListener('keydown', () => { keyboard = true; }, { capture: true });
  document.addEventListener('pointerdown', () => { keyboard = false; }, { capture: true });
  document.addEventListener('astro:before-preparation', event => {
    const current = ++sequence;
    document.querySelector('main')?.setAttribute('aria-busy', 'true');
    const covering = loader.cover(keyboard || reduced.matches);
    const load = event.loader;
    // Fetch immediately, in parallel with the short closing aperture. Only the
    // document swap waits for the cover; there is no delayed network request.
    event.loader = async () => {
      try { await Promise.all([load(), covering]); }
      catch (error) { if (current === sequence) loader.skip(); throw error; }
      finally { if (current === sequence && (event.signal.aborted || event.defaultPrevented)) loader.skip(); }
    };
    event.signal.addEventListener('abort', () => { if (current === sequence) loader.skip(); }, { once: true });
  });
  document.addEventListener('astro:before-swap', event => {
    const incoming = event.newDocument.documentElement;
    incoming.dataset.pageArrival = 'true';
    incoming.dataset.theme = document.documentElement.dataset.theme;
    event.newDocument.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => {
      meta.content = incoming.dataset.theme === 'dark' ? '#101114' : '#f0f1fa';
    });
    // The SVG transition is already covering the swap. Avoid a second snapshot
    // animation and the cross-document browser errors recorded previously.
    void event.viewTransition.ready.catch(() => {});
    event.viewTransition.skipTransition();
  });
  document.addEventListener('astro:after-swap', () => { document.querySelector('main')?.setAttribute('aria-busy', 'true'); });
  document.addEventListener('astro:page-load', () => {
    if (!sequence) return;
    const current = sequence;
    void loader.reveal().finally(() => { if (current === sequence) document.querySelector('main')?.removeAttribute('aria-busy'); });
  });
}
