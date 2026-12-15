import { brand } from '../data/brand';

// One persistent SVG cover; no renderer or external loading dependency.
export function createBrandLoader() {
  const element = document.querySelector<HTMLElement>('#brand-loader')!;
  const anchor = element.querySelector<SVGGElement>('.loader-anchor')!;
  const cut = element.querySelector<SVGGElement>('.loader-cut')!;
  const emblem = element.querySelector<HTMLElement>('.loader-emblem')!;
  const status = element.querySelector<HTMLElement>('.loader-status')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let revision = 0, skipped = false;
  let animation: Animation | undefined;
  let recoveryTimer: ReturnType<typeof setTimeout> | undefined;
  const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const duration = (name: string) => {
    const value = token(name);
    // Production CSS may normalize 500ms to .5s; WAAPI always expects ms.
    return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000);
  };
  const clearBusy = () => document.querySelector('main')?.removeAttribute('aria-busy');
  const hide = () => {
    clearTimeout(recoveryTimer); recoveryTimer = undefined;
    revision++; animation?.cancel(); animation = undefined;
    element.dataset.state = 'idle'; element.setAttribute('aria-hidden', 'true');
    document.documentElement.removeAttribute('data-intro'); clearBusy();
  };
  const skip = () => { skipped = true; hide(); };
  const geometry = () => {
    const box = emblem.getBoundingClientRect(), scale = box.width / brand.size;
    anchor.setAttribute('transform', `translate(${box.x} ${box.y}) scale(${scale})`);
    // Expand about a point inside the mark's solid upright, so the aperture clears every
    // viewport edge rather than leaving the letters' counters over the page.
    return Math.ceil(Math.hypot(innerWidth, innerHeight) / (brand.aperture.clearance * scale) * 2);
  };
  const move = async (from: number, to: number, fromAngle: number, toAngle: number, milliseconds: number, easing: string) => {
    animation?.cancel();
    // Geometric scaling keeps the mark legible through the aperture's journey.
    // Linear scale interpolation would cover the screen in its first few frames.
    const frames = Array.from({ length: 25 }, (_, index) => {
      const progress = index / 24;
      const scale = from * Math.pow(to / from, progress);
      return { transform: `scale(${scale}) rotate(${fromAngle + (toAngle - fromAngle) * progress}deg)`, offset: progress };
    });
    animation = cut.animate(frames, { duration: milliseconds, easing, fill: 'both' });
    await animation.finished.catch(() => {});
  };
  const budget = (task: Promise<unknown>) => new Promise<void>(resolve => {
    const timer = setTimeout(resolve, 1200);
    void task.catch(() => {}).finally(() => { clearTimeout(timer); resolve(); });
  });
  const prepare = async () => {
    const image = document.querySelector<HTMLImageElement>('.poster-large img, .form-poster');
    const tasks = [document.fonts.ready, image ? image.decode() : Promise.resolve(), new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))];
    await Promise.all(tasks.map(budget));
  };
  const reveal = async (id = revision, prepared = false) => {
    if (id !== revision || skipped || element.dataset.state === 'idle') return;
    if (!prepared) await prepare();
    if (id !== revision || skipped) return;
    status.textContent = 'Ready';
    const scale = geometry();
    element.dataset.state = 'revealing';
    const timing = element.dataset.mode === 'initial' ? '--duration-brand' : '--duration-route-reveal';
    // Let the logo grow before accelerating into the page. A front-loaded
    // drawer curve exposes almost everything too early, even on slow networks.
    await move(1, scale, 0, -12, duration(timing), token('--ease-in-out'));
    if (id === revision) hide();
  };
  const initial = async () => {
    if (!document.documentElement.hasAttribute('data-intro') || reduced.matches) { hide(); return; }
    const id = ++revision;
    skipped = false; element.dataset.mode = 'initial'; element.dataset.state = 'initial';
    element.setAttribute('aria-hidden', 'false');
    status.textContent = 'Preparing page';
    document.querySelector('main')?.setAttribute('aria-busy', 'true');
    // The requested first-visit identity assembly is the delight phase. Critical
    // resources load concurrently; optional WebGL never gates the page.
    const assembly = emblem.getAnimations({ subtree: true });
    await Promise.all([prepare(), ...assembly.map(item => item.finished.catch(() => {}))]);
    if (id !== revision) return;
    // A short recognition beat holds the completed mark, not a fake load count.
    // Use the same cancellable animation handle as the aperture, so keyboard
    // input and interrupted navigation release this phase immediately.
    animation = emblem.animate([{ opacity: 1 }, { opacity: 1 }], { duration: duration('--duration-brand-hold') });
    await animation.finished.catch(() => {});
    if (id === revision) await reveal(id, true);
  };
  const cover = async (instant: boolean) => {
    if (instant || reduced.matches) { skip(); return; }
    const wasCovered = element.dataset.state === 'initial' || element.dataset.state === 'waiting';
    const id = ++revision; skipped = false; animation?.cancel();
    clearTimeout(recoveryTimer);
    // No dismiss control is needed: a stalled request automatically uncovers
    // the existing page while Astro continues fetching or accepts a new link.
    recoveryTimer = setTimeout(skip, 4000);
    element.dataset.mode = 'route'; element.setAttribute('aria-hidden', 'false');
    status.textContent = 'Loading page';
    if (!wasCovered) {
      const scale = geometry();
      cut.style.transform = `scale(${scale}) rotate(-12deg)`;
      element.dataset.state = 'covering';
      await move(scale, 1, -12, 0, duration('--duration-page'), token('--ease-in-out'));
    }
    if (id === revision) element.dataset.state = 'waiting';
  };
  document.addEventListener('keydown', () => { if (element.dataset.state !== 'idle') skip(); }, { capture: true });
  reduced.addEventListener('change', () => { if (reduced.matches) skip(); });
  window.addEventListener('pageshow', event => { if (event.persisted) hide(); });
  window.addEventListener('resize', () => { if (element.dataset.state !== 'idle') skip(); });
  return { initial, cover, reveal, skip };
}
