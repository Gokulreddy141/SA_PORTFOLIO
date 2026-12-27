'use client';
import { useEffect, useRef } from 'react';

// Plays the frames in /public/frames as you scroll: top of page = first frame, bottom = last.
const COUNT = 56; // change this if you add more frames

export default function ScrollBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0, drawn = -1, raf;

    const frames = Array.from({ length: COUNT }, (_, i) => {
      const img = new Image();
      img.onload = () => { drawn = -1; };
      img.src = `/frames/f${i}.jpg`;
      return img;
    });

    const paint = (img, alpha) => {
      if (!img.naturalWidth) return;
      // phones (tall screens): show the picture in the top part so the face is not zoomed in
      const tall = canvas.height > canvas.width;
      const boxH = tall ? canvas.height * 0.6 : canvas.height;
      const scale = Math.max(canvas.width / img.naturalWidth, boxH / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, (canvas.width - w) / 2, (boxH - h) / 2, w, h);
      if (tall) {
        const fade = ctx.createLinearGradient(0, boxH * 0.7, 0, boxH);
        fade.addColorStop(0, 'rgba(42,0,22,0)');
        fade.addColorStop(1, '#2a0016');
        ctx.globalAlpha = 1;
        ctx.fillStyle = fade;
        ctx.fillRect(0, boxH * 0.7, canvas.width, canvas.height);
      }
    };

    const resize = () => {
      const r = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * r;
      canvas.height = canvas.clientHeight * r;
      drawn = -1;
    };

    let last = performance.now();
    const loop = (now = performance.now()) => {
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      const max = document.documentElement.scrollHeight - innerHeight;
      // rounded, so the picture always comes to rest on one clean frame
      const target = max > 0 ? Math.round(Math.min(1, Math.max(0, scrollY / max)) * (COUNT - 1)) : 0;
      current += (target - current) * (still ? 1 : 1 - Math.exp(-dt / 160));
      if (Math.abs(target - current) < 0.002) current = target;
      if (current !== drawn) {
        drawn = current;
        const i = Math.floor(current);
        // blend neighbouring frames so the motion never jumps
        const mix = current - i;
        paint(frames[i], 1);
        if (mix > 0 && i + 1 < COUNT) paint(frames[i + 1], mix);
      }
      raf = requestAnimationFrame(loop);
    };

    addEventListener('resize', resize);
    resize();
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }, []);

  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
