import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import backgroundHome from '../assets/photo/backgroundhome.jpg';
import HouseModel from '../components/HouseModel';

const title = 'PT. Sumber Cahaya Timur';

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const [stage] = q('[data-stage]');
    const [img] = q('[data-heroimg]');
    const [house] = q('[data-house]');
    const [mq] = q('[data-mqwrap]');

    // Intro: fondasi, dinding naik dari bawah, atap turun.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(q('[data-part="base"]'), { opacity: 0 }, { opacity: 1, duration: 0.36, ease: 'none' })
        .fromTo(q('[data-part="wall"]'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.81 }, 0.27)
        .fromTo(q('[data-roof]'), { y: -220 }, { y: 0, duration: 0.72 }, 1.08)
        .fromTo(q('[data-part="roof"]'), { opacity: 0 }, { opacity: 1, duration: 0.72, ease: 'none' }, 1.08);
    }

    gsap.set(q('[data-tilt]'), { rotationX: -18 });
    gsap.set(q('[data-spin]'), { rotationY: -35 });

    // Nama diam: satu baris (HP: dua baris), dikecilkan bila lebih lebar dari container.
    const [name] = q('h1');
    const fit = () => {
      name.style.fontSize = '';
      const room = name.parentElement.clientWidth;
      // lebar teks tidak persis linear terhadap font-size (hinting), jadi ulangi sampai muat
      for (let i = 0; i < 4 && name.getBoundingClientRect().width > room; i++) {
        name.style.fontSize = `${(parseFloat(getComputedStyle(name).fontSize) * room * 0.99) / name.getBoundingClientRect().width}px`;
      }
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);

    // Scroll (pin + scrub), posisi dalam satuan progres 0..1.
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: stage, start: 'top 84px', end: '+=1800', pin: true, scrub: 0.5, invalidateOnRefresh: true },
    })
      .to(q('[data-tilt]'), { rotationX: -26, duration: 0.6, ease: 'power3.out' }, 0)
      .to(q('[data-spin]'), { rotationY: 325, duration: 0.6, ease: 'power3.out' }, 0)
      .to(img, { opacity: 1, duration: 0.1 }, 0.55)
      .to(img, { width: () => stage.clientWidth, height: () => stage.clientHeight, borderRadius: 0, duration: 0.4, ease: 'power3.out' }, 0.6)
      .to(house, { scale: 1.9, duration: 0.4, ease: 'power3.out' }, 0.6)
      .to(house, { opacity: 0, duration: 0.2 }, 0.6)
      .to(q('[data-scrim]'), { opacity: 1, duration: 0.2 }, 0.75)
      .to(mq, { opacity: 0, duration: 0.1 }, 0.6)
      .fromTo(name, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power3.out' }, 0.84)
      .to(q('.herocopy'), { opacity: 1, duration: 0.15 }, 0.85);

    return () => window.removeEventListener('resize', fit);
  }, { scope: root });

  const toContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" data-sec ref={root} className="relative">
      <div data-stage className="relative h-[calc(100svh-84px)] overflow-hidden flex items-center justify-center">
        <div data-heroimg className="relative z-[2] w-[380px] h-[250px] overflow-hidden rounded-[6px] bg-[#C8CCD4] opacity-0">
          <img src={backgroundHome} alt="" className="w-full h-full object-cover" />
          <div data-scrim className="absolute inset-0 bg-[rgba(14,22,52,0.55)] opacity-0" />
        </div>

        <HouseModel />

        <div data-mqwrap aria-hidden="true" className="absolute z-[1] inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap text-[#16181D]">
          <div className="mq inline-flex">
            <span className="d text-[190px] max-md:text-[88px] font-semibold leading-none pr-[0.3em]">{title}</span>
            <span className="d text-[190px] max-md:text-[88px] font-semibold leading-none pr-[0.3em]">{title}</span>
          </div>
        </div>

        {/* Fase akhir di atas overlay: nama di tengah vertikal, teks + tombol di kiri bawah.
            HP: nama di tengah ruang di atas teks supaya tidak bertumpuk. */}
        <div className="absolute inset-0 z-[4] flex flex-col text-white">
          <div className="flex-1 flex items-center md:absolute md:inset-0">
            <div className="w-full max-w-[1200px] mx-auto px-8">
              <div>
                <h1 className="d inline-block whitespace-nowrap text-[clamp(44px,7vw,150px)] font-semibold leading-[1.02] opacity-0">
                  PT. Sumber <br className="md:hidden" />Cahaya Timur
                </h1>
              </div>
            </div>
          </div>
          <div className="herocopy relative mt-auto w-full max-w-[1200px] mx-auto px-8 pb-14 flex flex-wrap items-end justify-between gap-6 opacity-0">
            <div className="max-w-[560px]">
              <p className="mb-2.5 text-[19px] font-semibold">Perdagangan Umum | Kontraktor Sipil | Developer Perumahan</p>
              <p className="text-[17px] leading-[1.6] text-[#DDE3F3]">Mitra terpercaya dalam menyediakan solusi konstruksi dan perdagangan berkualitas tinggi sejak 2022</p>
            </div>
            <a href="#contact" onClick={toContact} className="hero-cta inline-flex items-center h-14 px-8 bg-white text-[#16181D] font-semibold rounded-full">
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
