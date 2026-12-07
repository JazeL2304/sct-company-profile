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
    // Mobile: tanpa pin, cukup scroll horizontal biasa (CSS scroll-snap).
    gsap.matchMedia().add('(min-width: 768px)', () => {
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
          gsap.set(c, { transformPerspective: 1400, rotationY: rel * -32, scale: 1 - Math.abs(rel) * 0.1 });
          gsap.set(c.querySelector('img'), { x: rel * -50, scale: 1.15 });
        });
      };

      gsap.to(track, {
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
      <div data-stage className="flex items-center md:h-[calc(100svh-84px)] md:overflow-hidden max-md:py-24 max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:scroll-pl-6">
        <div data-track className="flex items-center gap-14 max-md:gap-6 w-max pl-[176px] pr-[120px] max-md:px-6">
          <h2 className="d text-[88px] max-md:text-[40px] font-semibold leading-none w-[420px] max-md:w-[240px] flex-none snap-start">Klien &amp; Proyek Kami</h2>
          {projects.map((p) => (
            <a key={p.name} data-card href={p.link} target="_blank" rel="noopener noreferrer" className="lk block w-[620px] max-md:w-[80vw] flex-none text-white snap-start">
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
