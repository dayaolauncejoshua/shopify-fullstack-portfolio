import { gsap } from 'gsap';

export function initNavigation() {
  const dialog = document.querySelector<HTMLDialogElement>('#navigation-dialog');
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const slot = document.querySelector<HTMLElement>('.menu-trigger-slot');
  const dock = dialog?.querySelector<HTMLElement>('.menu-toggle-dock');
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!dialog || !toggle || !slot || !dock || !header) return () => {};
  const panels = Array.from(dialog.querySelectorAll<HTMLElement>('.menu-panel'));
  const links = Array.from(dialog.querySelectorAll<HTMLAnchorElement>('nav a'));
  const stack = dialog.querySelector<HTMLElement>('.menu-stack')!;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const { signal } = events;
  let tween: gsap.core.Timeline | undefined;
  let wanted = false, disposed = false, frame = 0;

  const buttonState = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    dialog.dataset.state = open ? 'open' : 'closing';
  };
  const alignDock = () => {
    const rect = slot.getBoundingClientRect();
    Object.assign(dock.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    if (dialog.open) {
      const available = innerHeight - stack.offsetTop - 18;
      const content = panels.reduce((height, panel) => height + panel.offsetHeight, 0) + (panels.length - 1) * 10;
      dialog.dataset.scrollable = String(content > available);
    }
  };
  const finish = (focus = true) => {
    wanted = false;
    buttonState(false);
    slot.append(toggle);
    dialog.close();
    document.body.classList.remove('menu-open');
    dialog.dataset.state = 'closed';
    gsap.set([...panels, ...links], { clearProps: 'all' });
    if (focus && !disposed) toggle.focus({ preventScroll: true });
  };

  function open(immediate = false) {
    tween?.kill(); wanted = true;
    if (!dialog!.open) {
      // Keep the same control in the modal top layer. The fixed-size slot retains
      // its original layout, and the dock uses its exact client coordinates.
      alignDock(); dock!.append(toggle!);
      document.body.classList.add('menu-open');
      dialog!.showModal(); stack.scrollTop = 0; alignDock();
      gsap.set(panels, { y: 130, rotationX: -14, rotation: 2.5, scale: 0.97, opacity: 0 });
      gsap.set(links, { y: 24, opacity: 0 });
    }
    buttonState(true); toggle!.focus({ preventScroll: true });
    if (immediate || motion.matches) {
      gsap.set(panels, { y: 0, rotationX: 0, rotation: 0, scale: 1, opacity: 1 });
      gsap.set(links, { y: 0, opacity: 1 });
      return;
    }
    tween = gsap.timeline()
      .to(panels, { y: 0, rotationX: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.38, stagger: 0.05, ease: 'power3.out' }, 0)
      .to(links, { y: 0, opacity: 1, duration: 0.24, stagger: 0.035, ease: 'power3.out' }, 0.08);
  }
  function close(immediate = false) {
    tween?.kill(); wanted = false; buttonState(false);
    if (immediate || motion.matches) { finish(); return; }
    tween = gsap.timeline({ onComplete: () => { if (!wanted && !disposed) finish(); } })
      .to(panels, {
        y: index => 100 + index * 36, rotationX: 12, rotation: index => index === 1 ? -3 : 3,
        scale: 0.97, opacity: 0, duration: 0.3, stagger: { each: 0.04, from: 'end' }, ease: 'power3.inOut',
      }, 0)
      .to(links, { y: 24, opacity: 0, duration: 0.18, stagger: { each: 0.02, from: 'end' }, ease: 'power3.inOut' }, 0);
  }
  toggle.addEventListener('click', event => {
    const keyboard = event.detail === 0;
    if (wanted) close(keyboard); else open(keyboard);
  }, { signal });
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(true); }, { signal });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'));
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first?.focus();
    }
  }, { signal });
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); }, { signal });
  dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    tween?.kill(); finish(false);
  }, { signal }));
  motion.addEventListener('change', () => {
    if (!dialog.open) return;
    if (wanted) open(true); else close(true);
  }, { signal });

  const footer = document.querySelector('#contact');
  const contactObserver = new IntersectionObserver(([entry]) => {
    const contact = entry.isIntersecting && entry.intersectionRatio >= 0.15;
    for (const link of links) {
      const value = contact ? (link.hash === '#contact' ? 'location' : undefined) : link.dataset.routeCurrent;
      if (value) link.setAttribute('aria-current', value); else link.removeAttribute('aria-current');
    }
  }, { threshold: [0, 0.15] });
  if (footer) contactObserver.observe(footer);

  const mark = header.querySelector<HTMLElement>('.wordmark')!;
  const darkSurfaces = Array.from(document.querySelectorAll<HTMLElement>('.form-stage, .approach-section, .site-footer, .tone-ink, [data-header-tone="dark"]'));
  const lightSurfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-header-tone="light"]'));
  const sync = () => {
    frame = 0;
    const rect = mark.getBoundingClientRect(), x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
    header.classList.toggle('over-dark', darkSurfaces.some(surface => {
      const box = surface.getBoundingClientRect();
      return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    }));
    header.classList.toggle('over-light', lightSurfaces.some(surface => {
      const box = surface.getBoundingClientRect();
      return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    }));
    if (dialog.open) alignDock();
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { passive: true, signal });
  sync();

  return () => {
    disposed = true; tween?.kill(); events.abort(); contactObserver.disconnect();
    cancelAnimationFrame(frame); finish(false); header.classList.remove('over-dark', 'over-light');
  };
}
