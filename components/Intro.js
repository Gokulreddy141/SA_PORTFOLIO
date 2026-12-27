'use client';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../app/data';

export default function Intro() {
  const [open, setOpen] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const canvas = useRef(null);
  const state = useRef({ done: false, speed: 0.6 });

  const finish = () => {
    setOpen(false);
    window.dispatchEvent(new Event('entered'));
  };

  useEffect(() => {
    if (!open) return;
    if (location.hash) { finish(); return; }
    const c = canvas.current, x = c.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const D = 1200;

let w,h,mx=0,my=0,tx=0,ty=0,speed=.6,raf;
const pts=Array.from({length:innerWidth<700?80:160},()=>({x:(Math.random()-.5)*2000,y:(Math.random()-.5)*1400,z:Math.random()*D}));
pts.forEach((a,i)=>a.n=pts.map((b,j)=>[j,Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)]).filter(q=>q[0]>i&&q[1]<380).slice(0,4).map(q=>q[0]));
function size(){const r=Math.min(devicePixelRatio,2);w=innerWidth;h=innerHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);if(still)draw()}
function draw(){
x.clearRect(0,0,w,h);mx+=(tx-mx)*.04;my+=(ty-my)*.04;
const P=pts.map(p=>{if(!still){p.z-=speed;if(p.z<1)p.z+=D}const k=420/(p.z+60);return{x:w/2+(p.x-mx*250)*k*.6,y:h/2+(p.y-my*180)*k*.6,a:Math.max(0,1-p.z/D),z:p.z,k}});
x.lineWidth=1;
pts.forEach((p,i)=>p.n.forEach(j=>{const a=P[i],b=P[j];if(Math.abs(a.z-b.z)>400)return;x.strokeStyle='rgba(255,30,80,'+Math.min(a.a,b.a)*.8+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}));
P.forEach(a=>{const r=Math.min(5,a.k*1.3);x.fillStyle='rgba(255,40,100,'+a.a*.25+')';x.beginPath();x.arc(a.x,a.y,r*3,0,7);x.fill();x.fillStyle='rgba(255,140,180,'+a.a+')';x.beginPath();x.arc(a.x,a.y,r,0,7);x.fill()})}

    function loop() {
      speed = state.current.speed;
      draw();
      if (state.current.done && state.current.speed < 40) state.current.speed *= 1.09;
      raf = requestAnimationFrame(loop);
    }
    const move = (e) => { tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5; };
    addEventListener('resize', size);
    addEventListener('pointermove', move);
    document.body.classList.add('locked');
    size();
    if (!still) loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      removeEventListener('pointermove', move);
      document.body.classList.remove('locked');
    };
  }, [open]);

  const start = () => {
    if (state.current.done) return;
    state.current.done = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    state.current.speed = 3;
    setLeaving(true);
    setTimeout(finish, 1300);
  };

  if (!open) return null;
  return (
    <div id="intro" className={leaving ? 'go' : ''} role="dialog" aria-modal="true" aria-labelledby="who">
      <canvas id="net" ref={canvas} aria-hidden="true" />
      <div className="card">
        <h2 id="who">{profile.name}</h2>
        <p>{profile.role}</p>
        <button id="start" autoFocus onClick={start} onKeyDown={(e) => e.key === 'Tab' && e.preventDefault()}>
          Start support session
        </button>
      </div>
    </div>
  );
}
