import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import kamangta from '../assets/photo/kamangta.png';
import tewaan from '../assets/photo/tewaan.png';
import citraloka from '../assets/photo/citraloka.png';

const projects = [
  { name: 'Perumahan Kamangta Blessing Residence', location: 'Minahasa', image: kamangta, link: 'https://maps.app.goo.gl/e4UrBwEU5qun1Uxr9?g_st=aw' },
  { name: 'Perumahan Damai Sukacita Tewaan', location: 'Bitung', image: tewaan, link: 'https://maps.app.goo.gl/SoiefbG2VXnsQdQq9?g_st=aw' },
  { name: 'Perumahan Citraloka Buha', location: 'Manado', image: citraloka, link: 'https://maps.app.goo.gl/tgcED7DhAUqo4qRC6?g_st=aw' },
];

export default function Projects() {
  const root = useRef(null);

  useGSAP(() => {
    // Pin + geser horizontal di semua ukuran; efek 3D di HP lebih halus.
    gsap.matchMedia().add({ mobile: '(max-width: 767px)', desktop: '(min-width: 768px)' }, (ctx) => {
      const fx = ctx.conditions.mobile ? { rot: 15, shrink: 0.06, shift: 20 } : { rot: 32, shrink: 0.1, shift: 50 };
      const q = gsap.utils.selector(root);
      const [stage] = q('[data-stage]');
      const [track] = q('[data-track]');
      const cards = q('[data-card]');
      const dist = () => Math.max(0, track.scrollWidth - stage.clientWidth);

      // Kartu miring 3D sesuai jarak dari tengah layar, foto bergeser parallax.
      const tilt = () => {
        const vw = window.innerWidth;
        cards.forEach((c) => {
          const r = c.getBoundingClientRect();
          const rel = gsap.utils.clamp(-1, 1, (r.left + r.width / 2 - vw / 2) / vw);
          gsap.set(c, { transformPerspective: 1400, rotationY: rel * -fx.rot, scale: 1 - Math.abs(rel) * fx.shrink });
          gsap.set(c.querySelector('img'), { x: rel * -fx.shift, scale: 1.15 });
        });
      };

      gsap.fromTo(track, { x: 0 }, {
        x: () => -dist(),
        ease: 'none',
        onUpdate: tilt,
        scrollTrigger: { trigger: stage, start: 'top 84px', end: () => `+=${dist()}`, pin: true, scrub: true, invalidateOnRefresh: true, onRefresh: tilt },
      });
      tilt();
    });
  }, { scope: root });

  return (
    <section id="projects" data-sec ref={root} className="relative bg-[#16181D] text-white">
      <div data-stage className="stage-h flex items-center overflow-hidden">
        <div data-track className="flex items-center gap-14 max-md:gap-5 w-max pl-[176px] pr-[120px] max-md:px-5">
          <h2 className="d text-[88px] max-md:text-[40px] font-semibold leading-none w-[420px] max-md:w-[80vw] flex-none">Klien &amp; Proyek Kami</h2>
          {projects.map((p) => (
            <a key={p.name} data-card href={p.link} target="_blank" rel="noopener noreferrer" className="lk block w-[620px] max-md:w-[80vw] flex-none text-white">
              <div className="h-[420px] max-md:h-[56vw] rounded-lg overflow-hidden bg-[#2A2D35]">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover scale-[1.15]" />
              </div>
              <div className="flex justify-between items-end gap-4 mt-[22px]">
                <div>
                  <h3 className="d text-[28px] max-md:text-[22px] font-semibold">{p.name}</h3>
                  <p className="mt-2 text-base text-[#A9AEBB]">{p.location}</p>
                </div>
                <svg className="ar flex-none" aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M7 17L17 7M9 7h8v8" /></svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
