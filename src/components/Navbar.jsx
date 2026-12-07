import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import logo from '../assets/photo/PT.SCT-LOGO.png';

const links = [
  ['home', 'Home'],
  ['about', 'Tentang'],
  ['vision', 'Visi & Misi'],
  ['services', 'Layanan'],
  ['projects', 'Proyek'],
  ['contact', 'Kontak'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef(null);
  const overlay = useRef(null);
  const tl = useRef(null);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    // scroll-margin-top 84px di <section> memberi offset navbar
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const close = () => {
    setOpen(false);
    menuBtn.current.focus({ preventScroll: true });
  };

  // Buka: tirai dari atas ke bawah, lalu link masuk dari bawah. Tutup: dibalik, lebih cepat.
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .set(overlay.current, { visibility: 'visible' })
      .fromTo(overlay.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut' })
      .fromTo(overlay.current.querySelectorAll('[data-ml]'), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 }, 0.35);
  });

  useEffect(() => {
    const t = tl.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!open) {
      t.timeScale(reduce ? 50 : 1.8).reverse();
      return;
    }
    t.timeScale(reduce ? 50 : 1).play();
    const focusId = requestAnimationFrame(() => overlay.current.querySelector('button').focus());
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuBtn.current.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(focusId);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <nav className="sticky top-0 z-[60] h-[84px] bg-[#EFEFEC] border-b border-[#DCDDD8]">
        <div className="max-w-[1200px] h-full mx-auto px-8 flex items-center justify-between">
          <a href="#home" onClick={(e) => go(e, 'home')} aria-label="PT. Sumber Cahaya Timur, ke atas">
            <img src={logo} alt="PT. SCT Logo" className="h-[46px] w-auto" />
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            className="flex items-center gap-3 h-12 px-1 text-[15px] font-semibold tracking-[0.04em] text-[#16181D]"
          >
            MENU
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="#16181D">
              <circle cx="3" cy="3" r="2" /><circle cx="11" cy="3" r="2" /><circle cx="3" cy="11" r="2" /><circle cx="11" cy="11" r="2" />
            </svg>
          </button>
        </div>
      </nav>

      <div
        ref={overlay}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-[100] bg-[#1F3FB0] text-white flex flex-col px-8 pt-7 pb-12"
        style={{ visibility: 'hidden' }}
      >
        <div className="flex justify-end">
          <button type="button" onClick={close} aria-label="Tutup menu" className="w-12 h-12 flex items-center justify-center">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
        <div className="ml mt-auto flex flex-col gap-1.5 max-w-[1200px] w-full self-center">
          {links.map(([id, label]) => (
            <div key={id} data-ml className="self-start">
              <a href={`#${id}`} onClick={(e) => go(e, id)} className="d flex items-center gap-4 text-[64px] max-md:text-[40px] leading-tight font-semibold text-white">
                {label}
                <svg className="ml-ar" aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
