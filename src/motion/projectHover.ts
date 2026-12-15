// Pointer feedback has its own layer; ScrollTrigger owns .poster-visual.
// Exact underdamped spring: mass 1, stiffness 100, damping 10 (animate skill).
export function initProjectHover() {
  const query = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const events = new AbortController();
  const { signal } = events;
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.project-card'));
  type Card = { card: HTMLElement; poster: HTMLElement; layer: HTMLElement };
  const records: Card[] = cards.flatMap(card => {
    const poster = card.querySelector<HTMLElement>('.project-poster');
    // Move a supplied capture and its clipping frame together. The screenshot
    // stays flush without enlargement or revealing empty edges inside the card.
    const layer = poster?.classList.contains('has-project-media') ? poster : card.querySelector<HTMLElement>('.poster-pointer');
    return poster && layer ? [{ card, poster, layer }] : [];
  });
  // Only the active card and its brief settling tail need animation frames.
  type State = Card & { x: number; y: number; vx: number; vy: number; tx: number; ty: number; hovered: boolean };
  const running = new Map<HTMLElement, State>();
  let frame = 0, last = 0;
  const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
  const spring = (position: number, velocity: number, target: number, dt: number) => {
    const offset = position - target, frequency = Math.sqrt(75), decay = Math.exp(-5 * dt);
    const sine = Math.sin(frequency * dt), cosine = Math.cos(frequency * dt);
    return [target + decay * (offset * cosine + (velocity + 5 * offset) / frequency * sine),
      decay * (velocity * cosine - (5 * velocity + 100 * offset) / frequency * sine)];
  };
  function clear(record: Card) {
    running.delete(record.layer);
    record.layer.style.removeProperty('transform');
    record.layer.style.removeProperty('will-change');
  }
  function reset() {
    cancelAnimationFrame(frame); frame = 0; last = 0;
    records.forEach(clear);
  }
  function draw(time: number) {
    frame = 0;
    if (document.hidden || !query.matches) { reset(); return; }
    const dt = Math.min((time - last) / 1000, 0.05); last = time;
    for (const state of running.values()) {
      [state.x, state.vx] = spring(state.x, state.vx, state.tx, dt);
      [state.y, state.vy] = spring(state.y, state.vy, state.ty, dt);
      // Velocity adds a small, directional flex; no repeating shake or random jitter.
      const skewX = clamp(state.vx * 0.012, 1.1), skewY = clamp(state.vy * 0.008, 0.7);
      const scale = state.poster.classList.contains('has-project-media') ? 1 : 1.04;
      state.layer.style.transform = `translate3d(${state.x}px,${state.y}px,0) rotate(${state.x * 0.02}deg) skew(${skewX}deg,${skewY}deg) scale(${scale})`;
      const settled = Math.abs(state.x - state.tx) + Math.abs(state.y - state.ty) < 0.02
        && Math.abs(state.vx) + Math.abs(state.vy) < 0.05;
      if (settled) {
        if (state.hovered) {
          state.x = state.tx; state.y = state.ty; state.vx = state.vy = 0;
          state.layer.style.transform = `translate3d(${state.x}px,${state.y}px,0) rotate(${state.x * 0.02}deg) scale(${scale})`;
          running.delete(state.layer);
          state.layer.style.removeProperty('will-change');
        } else clear(state);
      }
    }
    if (running.size) frame = requestAnimationFrame(draw);
  }
  function wake() {
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
  }
  function move(record: Card, event: PointerEvent) {
    if (!query.matches || document.hidden || event.pointerType === 'touch' || record.card.querySelector(':focus-visible')) return;
    const rect = record.poster.getBoundingClientRect();
    const nx = clamp((event.clientX - rect.left) / rect.width * 2 - 1, 1);
    const ny = clamp((event.clientY - rect.top) / rect.height * 2 - 1, 1);
    let state = running.get(record.layer);
    if (!state) {
      // Reuse the settled transform when movement starts again, avoiding a snap.
      const matrix = new DOMMatrixReadOnly(getComputedStyle(record.layer).transform);
      state = { ...record, x: matrix.m41, y: matrix.m42, vx: 0, vy: 0, tx: 0, ty: 0, hovered: true };
      running.set(record.layer, state);
    }
    state.tx = nx * Math.min(18, rect.width * 0.022);
    state.ty = ny * Math.min(12, rect.height * 0.018);
    state.hovered = true;
    record.layer.style.willChange = 'transform';
    wake();
  }
  function leave(record: Card) {
    let state = running.get(record.layer);
    if (!state && record.layer.style.transform) {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(record.layer).transform);
      state = { ...record, x: matrix.m41, y: matrix.m42, vx: 0, vy: 0, tx: 0, ty: 0, hovered: false };
      running.set(record.layer, state);
    }
    if (state) { state.tx = state.ty = 0; state.hovered = false; wake(); }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (!entry.isIntersecting) {
      const record = records.find(record => record.card === entry.target);
      if (record) clear(record);
    }
  });
  for (const record of records) {
    record.card.addEventListener('pointerenter', event => move(record, event), { signal, passive: true });
    record.card.addEventListener('pointermove', event => move(record, event), { signal, passive: true });
    record.card.addEventListener('pointerleave', () => leave(record), { signal });
    record.card.addEventListener('pointercancel', () => clear(record), { signal });
    record.card.addEventListener('focusin', () => clear(record), { signal });
    observer.observe(record.card);
  }
  query.addEventListener('change', reset, { signal });
  document.addEventListener('visibilitychange', reset, { signal });
  window.addEventListener('blur', reset, { signal });
  window.addEventListener('resize', reset, { signal, passive: true });
  window.addEventListener('scroll', () => records.forEach(leave), { signal, passive: true });
  return () => { events.abort(); observer.disconnect(); reset(); };
}
