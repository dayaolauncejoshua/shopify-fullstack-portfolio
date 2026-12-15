import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initRipples } from './ripples';
import { initScrollMotion } from './scrollExperience';
import { initNavigation } from './navigation';
import { initProjectHover } from './projectHover';
import { initTheme } from '../theme';
import { initPageTransitions } from './pageTransitions';
let destroy: (() => void) | undefined;
initPageTransitions();
document.addEventListener('astro:page-load', initExperience);
document.addEventListener('astro:before-swap', () => destroy?.());
window.addEventListener('pageshow', event => { if (event.persisted) initExperience(); });
export function initExperience() {
    destroy?.();
    const events = new AbortController();
    const { signal } = events;
    const themeCleanup = initTheme();
    let disposed = false;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 701px)' }, context => {
        if (!context.conditions?.motion) return;
        const intro = document.querySelector('.hero-intro');
        const pageArrival = document.documentElement.hasAttribute('data-page-arrival');
        if (intro && !pageArrival)
            gsap.from(intro.children, { y: 24, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', clearProps: 'all' });
        const art = document.querySelector('.form-stage');
        if (art && !pageArrival)
            gsap.from(art, { y: 50, opacity: 0, duration: 1.1, delay: 0.12, ease: 'power3.out', clearProps: 'all' });
        return initScrollMotion(Boolean(context.conditions.desktop));
    });
    const navigationCleanup = initNavigation();
    const rippleCleanup = initRipples();
    const projectHoverCleanup = initProjectHover();
    // Native disclosures change document height; keep downstream scroll ranges aligned.
    document.querySelectorAll('#stores-in-rollout details').forEach(details => {
        details.addEventListener('toggle', () => ScrollTrigger.refresh(), { signal });
    });
    destroy = () => {
        disposed = true;
        events.abort(); media.revert(); navigationCleanup(); rippleCleanup(); projectHoverCleanup(); themeCleanup();
    };
    window.addEventListener('pagehide', () => destroy?.(), { once: true, signal });
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
}
