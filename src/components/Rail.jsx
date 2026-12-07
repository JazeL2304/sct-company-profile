import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

const pad = (n) => String(n).padStart(2, '0');

export default function Rail() {
  const [sec, setSec] = useState(0);
  const [total, setTotal] = useState(7);
  const fill = useRef(null);

  useGSAP(() => {
    const secs = gsap.utils.toArray('[data-sec]');
    setTotal(secs.length);
    secs.forEach((s, i) =>
      ScrollTrigger.create({ trigger: s, start: 'top 45%', onEnter: () => setSec(i), onLeaveBack: () => setSec(Math.max(0, i - 1)) }),
    );
    // Menempel di bawah rel: mulai 40px, penuh sampai tepat di bawah angka di akhir halaman.
    const h = () => fill.current.offsetHeight || 40; // 0 saat rel disembunyikan (< 1360px)
    gsap.fromTo(fill.current, { scaleY: () => Math.min(1, 40 / h()) }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'max', scrub: 0.3, invalidateOnRefresh: true } });
  });

  return (
    <div
      aria-hidden="true"
      className="hidden min-[1360px]:flex fixed left-0 top-[84px] bottom-0 w-[112px] z-40 flex-col items-center border-r border-[#DCDDD8] bg-[#EFEFEC] transition-opacity duration-[400ms]"
      style={{ opacity: sec > 0 ? 1 : 0 }}
    >
      <div className="d mt-12 text-[58px] font-semibold text-[#C4C6CC] [writing-mode:vertical-rl] rotate-180">
        {pad(sec + 1)}/{pad(total)}
      </div>
      <div className="relative w-full flex-1 mt-8">
        <div ref={fill} className="absolute inset-0 bg-[#1F3FB0] origin-bottom" />
      </div>
    </div>
  );
}
