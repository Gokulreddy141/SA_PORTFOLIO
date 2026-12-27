'use client';
import { useEffect } from 'react';

// Scroll bar, count-up numbers, slide-in sections and tilting cards.
export default function Effects() {
  useEffect(() => {
    const bar = document.getElementById('bar');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    const cleanup = () => removeEventListener('scroll', onScroll);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return cleanup;

    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      const n = Number(el.dataset.n);
      if (!n) {
        el.animate([{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 700, easing: 'ease-out' });
        return;
      }
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.max(0, Math.min(1, (t - t0) / 1200));
        el.textContent = Math.round(n * k) + el.dataset.suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      step(t0);
    }), { threshold: 0.15 });

    const watch = () => document.querySelectorAll('[data-n], .panel h2, .panel h3').forEach((e) => io.observe(e));
    if (document.getElementById('intro')) addEventListener('entered', watch, { once: true });
    else watch();

    const cards = [...document.querySelectorAll('.tilt')];
    cards.forEach((card) => {
      card.onpointermove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
      };
      card.onpointerleave = () => { card.style.transform = ''; };
    });

    return () => {
      cleanup();
      io.disconnect();
      removeEventListener('entered', watch);
      cards.forEach((c) => { c.onpointermove = null; c.onpointerleave = null; });
    };
  }, []);
  return <div id="bar" aria-hidden="true" />;
}
