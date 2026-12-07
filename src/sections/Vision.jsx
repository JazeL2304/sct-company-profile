import React from 'react';

const missions = [
  'Menyediakan produk/jasa berkualitas tinggi dan inovatif',
  'Membangun hubungan jangka panjang dengan pelanggan',
  'Mengembangkan SDM yang kompeten dan profesional',
  'Menerapkan tata kelola perusahaan yang baik',
  'Menciptakan nilai tambah berkelanjutan',
];

const values = [
  { title: 'Integritas', desc: 'Kejujuran dan transparansi' },
  { title: 'Profesionalisme', desc: 'Kualitas tinggi' },
  { title: 'Inovasi', desc: 'Solusi terbaik' },
  { title: 'Kolaborasi', desc: 'Kerja sama solid' },
  { title: 'Fokus Pelanggan', desc: 'Kepuasan utama' },
  { title: 'Tanggung Jawab', desc: 'Peduli lingkungan' },
];

export default function Vision() {
  return (
    <section id="vision" data-sec className="pt-36 overflow-hidden">
      <div className="wrap">
        <h2 data-fx="up" className="d text-[88px] max-md:text-[40px] font-semibold leading-none">Visi &amp; Misi</h2>
        <div className="flex flex-wrap gap-x-[72px] gap-y-14 mt-[72px]">
          <div data-fx="up" className="visi flex-[1_1_380px] min-w-0">
            <h3 className="d label relative inline-block mb-[18px]">Visi</h3>
            <p className="d text-[30px] max-md:text-[24px] font-medium leading-[1.3] text-[#1F3FB0]">
              Menjadi perusahaan terkemuka dan terpercaya di Indonesia dalam bidang perdagangan umum, kontraktor sipil dan developer perumahan yang memberikan nilai tambah berkelanjutan bagi pelanggan, karyawan, pemegang saham, dan masyarakat.
            </p>
          </div>
          <div className="flex-[1_1_360px] min-w-0">
            <h3 data-fx="up" className="d label mb-1.5">Misi</h3>
            <ul className="misi text-lg leading-[1.5]">
              {missions.map((m) => (
                <li key={m} data-fx="up" className="relative -mx-3 px-3 py-[18px] border-b border-[#D3D4CF] last:border-b-0">
                  <svg className="absolute left-1 top-[26px]" aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F3FB0" strokeWidth="2.6"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <h3 data-fx="up" className="d label mt-[120px]">Nilai-Nilai Perusahaan</h3>
      </div>
      {/* Full-width; di >= 1360px digeser 112px supaya tidak tertutup rel kiri */}
      <div className="mt-8 bg-[#16181D] text-white px-8 min-[1360px]:pl-[144px] overflow-hidden">
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-px">
          {values.map((v) => (
            <li key={v.title} data-fx="up" tabIndex={0} className="val bg-[#16181D] shadow-[-1px_0_0_#3A3D46] px-4 py-10 [container-type:inline-size]">
              {/* 30px; mengecil hanya bila kolom terlalu sempit untuk kata terpanjang ("Profesionalisme" kira-kira 6,5em) */}
              <div className="d text-[min(30px,calc(100cqi/6.8))] font-semibold">{v.title}</div>
              <div className="mt-1.5 text-base text-[#A9AEBB]">{v.desc}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
