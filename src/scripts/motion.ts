import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis();
  const tick = (time: number) => lenis.raf(time * 1000);
  const resetScroll = () => lenis.reset();

  const followAnchor = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link?.hash) return;

    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    lenis.reset();
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);

    if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    lenis.scrollTo(target);
  };

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  window.addEventListener('click', followAnchor);
  window.addEventListener('popstate', resetScroll);

  gsap.from('[data-hero-intro]', {
    y: 12,
    opacity: 0,
    duration: 0.55,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });

  const stats = document.querySelector<HTMLElement>('[data-hero-stats]');
  let resetStats: (() => void) | undefined;

  if (stats) {
    const numberFormat = new Intl.NumberFormat('en-IN');
    const counters = Array.from(stats.querySelectorAll<HTMLElement>('.stat-counter'), (element) => ({
      element,
      value: Number(element.dataset.value),
      suffix: element.dataset.suffix ?? '',
    }));
    const count = { progress: 0 };

    resetStats = () => {
      delete stats.dataset.counting;
      for (const { element } of counters) element.textContent = '';
    };

    gsap.timeline({ scrollTrigger: { trigger: stats, start: 'top 90%', once: true } })
      .from(stats.children, {
        y: 10,
        opacity: 0,
        duration: .4,
        stagger: .065,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
      .to(count, {
        progress: 1,
        duration: 1.1,
        ease: 'power2.out',
        onStart: () => { stats.dataset.counting = ''; },
        onUpdate: () => {
          for (const { element, value, suffix } of counters) {
            const displayValue = numberFormat.format(Math.round(value * count.progress));
            element.textContent = `${displayValue}${suffix}`;
          }
        },
        onComplete: resetStats,
      }, .1);
  }

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((section) => {
    gsap.from(section, {
      y: 16,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: section, start: 'top 92%', once: true },
    });
  });

  return () => {
    resetStats?.();
    window.removeEventListener('click', followAnchor);
    window.removeEventListener('popstate', resetScroll);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
});

