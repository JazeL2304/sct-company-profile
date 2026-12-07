import React, { useRef } from 'react';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

export default function About() {
  const big = useRef(null);

  // Per kata untuk hover; aria "auto" = paragraf diberi aria-label kalimat utuh, potongan kata aria-hidden.
  useGSAP(() => {
    SplitText.create(big.current, { type: 'words', wordsClass: 'w', tag: 'span', aria: 'auto' });
  });

  return (
    <section id="about" data-sec className="bg-white pt-36 pb-[136px]">
      <div className="wrap">
        <h2 data-fx="up" className="d label flex items-center gap-3">
          <span data-fx="draw" aria-hidden="true" className="block w-10 h-0.5 bg-[#1F3FB0] origin-left" />
          Tentang Kami
        </h2>
        <p ref={big} data-fx="read" className="about-big d mt-7 mb-10 max-w-[960px] text-[46px] max-md:text-[28px] font-medium leading-[1.18] text-[#1F3FB0]">
          PT. Sumber Cahaya Timur adalah perusahaan yang bergerak di bidang perdagangan umum, kontraktor sipil dan developer perumahan. Didirikan pada tahun 2022, kami berkomitmen untuk memberikan solusi dan produk berkualitas tinggi kepada pelanggan kami, didukung oleh tim profesional dan berdedikasi.
        </p>
        <p data-fx="read" className="about-sub max-w-[640px] text-[19px] leading-[1.65] text-[#4A4F5C]">
          Dengan pengalaman yang terus bertumbuh dan semangat inovasi, PT. Sumber Cahaya Timur bertekad untuk menjadi mitra terpercaya dan terkemuka di industrinya.
        </p>
      </div>
    </section>
  );
}
