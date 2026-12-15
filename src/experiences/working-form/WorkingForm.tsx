import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

const Scene = lazy(() => import('./Scene'));
export interface FormInput { x: number; y: number; progress: number; hover: boolean; }

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(_error: Error, _info: ErrorInfo) { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function WorkingForm() {
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<FormInput>({ x: 0, y: 0, progress: 0, hover: false });
  const invalidate = useRef<(() => void) | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = matchMedia('(min-width: 701px) and (pointer: fine)');
    const update = () => {
      setReduced(motion.matches);
      setEnabled(!motion.matches && desktop.matches);
      setReady(false);
    };
    update();
    setMounted(true);
    motion.addEventListener('change', update);
    desktop.addEventListener('change', update);
    return () => { motion.removeEventListener('change', update); desktop.removeEventListener('change', update); };
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let visible = true;
    const sync = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin: '40px' });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, []);

  useEffect(() => {
    if (!enabled || reduced || paused || failed) return;
    const element = root.current;
    if (!element) return;
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const pointer = (event: PointerEvent) => {
      if (!fine.matches) return;
      input.current.hover = true;
      const rect = element.getBoundingClientRect();
      input.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      input.current.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      invalidate.current?.();
    };
    const leave = () => { input.current.hover = false; input.current.x = 0; input.current.y = 0; invalidate.current?.(); };
    element.addEventListener('pointermove', pointer);
    element.addEventListener('pointerleave', leave);
    let disposed = false;
    let cleanup: (() => void) | undefined;
    // GSAP is loaded with the experience, never as a prerequisite for reading.
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(input.current, { progress: 1, ease: 'none', onUpdate: () => invalidate.current?.(), scrollTrigger: {
          trigger: element, start: 'top top', end: 'bottom top', scrub: 0.5,
        } });
      });
      cleanup = () => media.revert();
    });
    return () => { disposed = true; cleanup?.(); element.removeEventListener('pointermove', pointer); element.removeEventListener('pointerleave', leave); };
  }, [enabled, reduced, paused, failed]);

  const showScene = enabled && !reduced && !paused && !failed;
  return (
    <div ref={root} className="form-overlay" data-ready={showScene && ready ? 'true' : 'false'}>
      {showScene && <SceneBoundary onFailure={() => setFailed(true)}><Suspense fallback={null}><Scene input={input} active={active} bindInvalidate={(fn) => { invalidate.current = fn; }} onReady={() => setReady(true)} onFailure={() => setFailed(true)} /></Suspense></SceneBoundary>}
      {mounted && <div className="form-controls mono">
        {reduced || failed ? <span className="form-state">{reduced ? 'Static view · reduced motion' : 'Static view'}</span>
          : enabled ? <button type="button" className="mono" aria-pressed={paused} onClick={() => { setPaused(!paused); setReady(false); }}>{paused ? 'Resume 3D' : 'Pause 3D'}</button>
          : <button type="button" className="mono" onClick={() => { setEnabled(true); setReady(false); }}>Explore in 3D</button>}
      </div>}
    </div>
  );
}
