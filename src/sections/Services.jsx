import React from 'react';

const services = [
  { title: 'Perdagangan Umum', items: ['Distribusi dan penjualan bahan bangunan', 'Jaringan distribusi luas di Sulawesi Utara'], card: 'top-[112px] bg-[#1F3FB0] text-white', line: 'border-white/25' },
  { title: 'Kontraktor Sipil', items: ['Jasa konstruksi sipil (bangunan gedung)', 'Manajemen proyek', 'Desain dan perencanaan'], card: 'top-[136px] bg-[#16181D] text-white', line: 'border-white/20' },
  { title: 'Developer Perumahan', items: ['Jasa konstruksi sipil (bangunan rumah)', 'Desain dan perencanaan rumah'], card: 'top-[160px] bg-[#E4E6EC] text-[#16181D]', line: 'border-[#C4C7D0]' },
];

const advantages = [
  { title: 'Pengalaman & Keahlian', desc: 'Tim manajemen dan staf yang berpengalaman dan ahli di bidangnya' },
  { title: 'Kualitas & Standar', desc: 'Komitmen terhadap kualitas produk/layanan yang tinggi dan kepatuhan terhadap standar industri' },
  { title: 'Jaringan Luas', desc: 'Hubungan yang kuat dengan pemasok/vendor terkemuka dan jaringan distribusi/klien yang luas' },
  { title: 'Inovasi Berkelanjutan', desc: 'Adaptasi terhadap teknologi dan tren terbaru untuk memberikan solusi terbaik' },
  { title: 'Pelayanan Pelanggan', desc: 'Pendekatan yang berpusat pada pelanggan dengan dukungan purna jual yang responsif' },
  { title: 'Manajemen Efisien', desc: 'Operasional yang efisien untuk memastikan harga yang kompetitif dan pengiriman tepat waktu' },
];

export default function Services() {
  return (
    <section id="services" data-sec className="bg-white pt-36 pb-[136px]">
      <div className="wrap">
        <h2 data-fx="up" className="d text-[88px] max-md:text-[40px] font-semibold leading-none mb-[72px]">Bidang Usaha &amp; Layanan</h2>
        <div className="flex flex-col gap-7">
          {services.map((s) => (
            <article key={s.title} tabIndex={0} className={`svc sticky ${s.card} rounded-[10px] p-14 max-md:p-7 min-h-[320px] flex flex-wrap justify-between gap-8`}>
              <h3 className="d text-[60px] max-md:text-[40px] font-semibold leading-none">{s.title}</h3>
              <ul className="text-lg leading-[1.5] flex-[0_1_380px]">
                {s.items.map((it) => (
                  <li key={it} tabIndex={0} className={`relative py-3.5 border-b ${s.line} last:border-b-0`}>
                    <svg className="absolute -left-3 top-[22px]" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    <span className="inline-block">{it}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <h3 data-fx="up" className="d label mt-[136px] mb-9">Keunggulan Kompetitif</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-12 border-t border-[#D3D4CF]">
          {advantages.map((a) => (
            <div key={a.title} data-fx="up" tabIndex={0} className="adv px-4 py-7 border-b border-[#D3D4CF]">
              <div className="d text-2xl font-semibold">{a.title}</div>
              <p className="mt-2.5 text-base leading-[1.55] text-[#4A4F5C]">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
