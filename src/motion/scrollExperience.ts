import { gsap } from 'gsap';

// Spatial storytelling, tied to native scroll progress in both directions.
// These are scene ranges, not durations for frequently used UI controls.
const motion = { scrub: 0.5, entry: 0.28, exitAt: 0.82, exit: 0.18 } as const;

export function initScrollMotion(desktop: boolean) {
  const restore: (() => void)[] = [];
  const distance = desktop ? 88 : 38;
  const band = (trigger: Element) => ({
    trigger, start: 'top 96%', end: 'bottom 4%', scrub: motion.scrub,
    invalidateOnRefresh: true,
  });

  function characters(element: HTMLElement) {
    const original = Array.from(element.childNodes).map(node => node.cloneNode(true));
    const originalLabel = element.getAttribute('aria-label');
    // Keep intact words for assistive technology while decorative glyphs animate.
    element.setAttribute('aria-label', element.innerText.replace(/\s+/g, ' ').trim());
    const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('en', { granularity: 'grapheme' }) : null;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      for (const token of (node.textContent ?? '').split(/(\s+)/)) {
        if (!token.trim()) { fragment.append(document.createTextNode(token)); continue; }
        const clip = document.createElement('span');
        const word = document.createElement('span');
        clip.className = 'motion-word-clip'; word.className = 'motion-word';
        clip.setAttribute('aria-hidden', 'true');
        const glyphs = segmenter ? Array.from(segmenter.segment(token), part => part.segment) : Array.from(token);
        for (const glyph of glyphs) {
          const character = document.createElement('span');
          character.className = 'motion-char'; character.textContent = glyph; word.append(character);
        }
        clip.append(word); fragment.append(clip);
      }
      node.replaceWith(fragment);
    }
    restore.push(() => {
      element.replaceChildren(...original);
      if (originalLabel === null) element.removeAttribute('aria-label'); else element.setAttribute('aria-label', originalLabel);
    });
    return element.querySelectorAll<HTMLElement>('.motion-char');
  }

  function title(element: HTMLElement) {
    const parts = characters(element);
    gsap.timeline({ scrollTrigger: band(element) })
      .fromTo(parts, { yPercent: 108, rotationX: -65, opacity: 0, transformPerspective: 600 }, {
        yPercent: 0, rotationX: 0, opacity: 1, duration: 0.28,
        stagger: { amount: 0.12, ease: 'sine.inOut' }, ease: 'power3.out',
      }, 0)
      .to(parts, { yPercent: -105, rotationX: 45, opacity: 0, duration: 0.16, stagger: { amount: 0.06, ease: 'sine.inOut' }, ease: 'power3.inOut' }, 0.78);
  }

  gsap.utils.toArray<HTMLElement>(
    '.statement-section h2, .section-heading h2, .approach-intro h2, .page-heading h1, '
    + '.case-heading h1, .about-story h2, .about-experience h2, .about-capabilities h2, '
    + '.contact-heading > span:first-child',
  ).forEach(title);

  const items = gsap.utils.toArray<HTMLElement>(
    '.statement-body, .statement-stats > div, .section-heading > p, .approach-intro > p, '
    + '.capability-row, .experience-entry, .toolkit-grid > div, .case-body > *, '
    + '.about-story > div:last-child, .page-heading > p, .case-description, .all-work-row, .next-project',
  );
  for (const element of items) {
    element.dataset.scrollItem = '';
    restore.push(() => delete element.dataset.scrollItem);
    gsap.timeline({ scrollTrigger: band(element) })
      .fromTo(element, { y: distance * 0.65, opacity: 0.2 }, {
        y: 0, opacity: 1, duration: motion.entry, ease: 'power3.out',
      }, 0)
      .to(element, { y: -distance * 0.4, opacity: 0.25, duration: motion.exit, ease: 'power3.inOut' }, motion.exitAt);
  }

  // One timeline per visual row: the pair arrives together with a small offset.
  gsap.utils.toArray<HTMLElement>('.project-grid').forEach(grid => {
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.project-card'));
    const count = desktop ? 2 : 1;
    for (let row = 0; row < cards.length; row += count) {
      const pair = cards.slice(row, row + count);
      const timeline = gsap.timeline({ scrollTrigger: band(pair[0]) });
      timeline.fromTo(pair, { y: distance, opacity: 0.15, scale: 0.965, rotation: desktop ? 1.4 : 0 }, {
        y: 0, opacity: 1, scale: 1, rotation: 0, duration: 0.24,
        stagger: 0.045, ease: 'power3.out',
      }, 0);
      pair.forEach((card, index) => {
        const heading = card.querySelector<HTMLElement>('h3');
        if (heading) timeline.fromTo(characters(heading), { yPercent: 105, rotationX: -55, transformPerspective: 600 }, {
          yPercent: 0, rotationX: 0, duration: 0.24, stagger: { amount: 0.08, ease: 'sine.inOut' }, ease: 'power3.out',
        }, 0.1 + index * 0.045);
        timeline.fromTo(card.querySelectorAll('.project-meta, .project-scope'), { y: 24, opacity: 0.2 }, {
          y: 0, opacity: 1, duration: 0.18, stagger: 0.045, ease: 'power3.out',
        }, 0.12 + index * 0.045);
      });
      timeline.to(pair, { y: -distance * 0.7, scale: 0.98, opacity: 0.25, duration: 0.18, ease: 'power3.inOut' }, 0.82);
    }
  });

  gsap.utils.toArray<HTMLElement>('.project-poster').forEach(poster => {
    // Supplied screenshots retain their full UI; animate the card, not a zoomed crop.
    if (poster.matches('.has-project-media')) return;
    const visual = poster.querySelector('.poster-visual');
    gsap.fromTo(visual, { yPercent: -6, scale: 1.14 }, {
      yPercent: 6, scale: 1.14, ease: 'none',
      scrollTrigger: { trigger: poster, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
    });
    const copy = poster.querySelector('.poster-copy');
    if (copy) gsap.fromTo(copy, { y: -18 }, {
      y: 18, ease: 'none',
      scrollTrigger: { trigger: poster, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
    });
  });

  const statement = document.querySelector('.statement-section');
  if (statement) {
    const scrollTrigger = { trigger: statement, start: 'top bottom', end: 'bottom top', scrub: 0.55 };
    gsap.fromTo('.code-assembly', { y: desktop ? 100 : 36, rotation: -9 }, {
      y: desktop ? -100 : -36, rotation: 9, ease: 'none', scrollTrigger,
    });
    gsap.fromTo('.assembly-left', { x: -34, y: -48, rotation: -12, svgOrigin: '200 275' }, {
      x: 22, y: 42, rotation: 9, ease: 'none', scrollTrigger,
    });
    gsap.fromTo('.assembly-right', { x: 38, y: 48, rotation: 12, svgOrigin: '470 275' }, {
      x: -22, y: -42, rotation: -9, ease: 'none', scrollTrigger,
    });
    gsap.fromTo('.assembly-slash', { rotation: -14, y: 30, svgOrigin: '330 275' }, {
      rotation: 15, y: -30, ease: 'none', scrollTrigger,
    });
  }

  gsap.utils.toArray<HTMLElement>('.scroll-routes').forEach(field => {
    const trigger = field.parentElement!;
    const timeline = gsap.timeline({ scrollTrigger: {
      trigger, start: 'top 80%', end: 'bottom 65%', scrub: 0.4, invalidateOnRefresh: true,
    } });
    field.querySelectorAll<SVGGElement>('.route-plane').forEach(plane => {
      const path = plane.querySelector<SVGPathElement>('path')!;
      const length = path.getTotalLength();
      // Normalized pathLength=1 needs fractional offsets; CSS pixel rounding
      // would otherwise turn this into a single on/off jump at halfway.
      timeline.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, autoRound: false, duration: 1, ease: 'none' }, 0);
      plane.querySelectorAll<SVGRectElement>('rect').forEach(node => {
        const box = node.getBBox(), x = box.x + box.width / 2, y = box.y + box.height / 2;
        // Locate each node on the path once; no geometry reads during scrolling.
        let closest = Infinity, at = 0;
        for (let sample = 0; sample <= 160; sample++) {
          const point = path.getPointAtLength(length * sample / 160);
          const distance = Math.hypot(point.x - x, point.y - y);
          if (distance < closest) { closest = distance; at = sample / 160; }
        }
        timeline.fromTo(node, { opacity: 0, scale: 0.7, svgOrigin: `${x} ${y}` }, {
          opacity: 1, scale: 1, duration: 0.06, ease: 'power3.out',
        }, Math.min(at, 0.94));
      });
    });
  });

  const hero = document.querySelector('.hero');
  if (hero) {
    gsap.fromTo('.hero-art', { yPercent: 0, scale: 1, opacity: 1 }, {
      yPercent: -6, scale: 0.97, opacity: 0.6, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 },
    });
  }
  const monogram = document.querySelector('.about-monogram');
  if (monogram) gsap.fromTo(monogram, { y: 36, rotation: -3 }, {
    y: -36, rotation: 3, ease: 'none',
    scrollTrigger: { trigger: monogram.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
  });

  return () => { restore.reverse().forEach(reset => reset()); };
}
