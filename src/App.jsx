import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Navbar from './components/Navbar';
import Rail from './components/Rail';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Vision from './sections/Vision';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Organization from './sections/Organization';
import Contact from './sections/Contact';

export default function App() {
  // Efek umum per elemen [data-fx]; jalan setelah pin di section anak dibuat.
  useGSAP(() => {
    gsap.utils.toArray('[data-fx="read"]').forEach((el) =>
      gsap.fromTo(el, { opacity: 0.15 }, { opacity: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: true } }),
    );
    gsap.utils.toArray('[data-fx="wipe"]').forEach((el) =>
      gsap.fromTo(el, { clipPath: 'inset(10% 6% round 10px)' }, { clipPath: 'inset(0% 0% round 10px)', ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: true } }),
    );
    // Reveal sekali jalan: dilewati bila reduced-motion, supaya konten tidak pernah tersembunyi.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ups = gsap.utils.toArray('[data-fx="up"]');
      gsap.set(ups, { opacity: 0, y: 40 });
      ScrollTrigger.batch(ups, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 }),
      });
      gsap.utils.toArray('[data-fx="draw"]').forEach((el) =>
        gsap.from(el, { scaleX: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }),
      );
    }
    // Font Google dan gambar mengubah tinggi konten: hitung ulang posisi pin setelah dimuat.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    if (document.readyState !== 'complete') window.addEventListener('load', refresh, { once: true });
    return () => window.removeEventListener('load', refresh);
  });

  return (
    <div className="overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <Services />
      <Projects />
      <Organization />
      <Contact />
      <Footer />
      {/* Terakhir: trigger-nya harus dibuat setelah semua pin. */}
      <Rail />
    </div>
  );
}
