import React from 'react';

const groups = [
  { title: 'Dewan Komisaris', people: [['Roni.S.T', 'Komisaris Utama'], ['Jason Lim. S.T, B. Eng (Hons)', 'Komisaris']] },
  { title: 'Direksi', people: [['Imelda Potu. S.E', 'Direktur Utama'], ['Jastin Lim', 'Direktur']] },
];

export default function Organization() {
  return (
    <section data-sec className="bg-white pt-36 pb-[136px]">
      <div className="wrap">
        <h2 data-fx="up" className="d text-[88px] max-md:text-[40px] font-semibold leading-none mb-[72px]">Struktur Organisasi</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-12 gap-y-14">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 data-fx="up" className="d label mb-3.5">{g.title}</h3>
              <div data-fx="draw" className="h-0.5 bg-[#16181D] origin-left" />
              {g.people.map(([name, role]) => (
                <div key={name} className="row px-4 py-[26px] border-b border-[#D3D4CF] transition-colors duration-300">
                  <div className="d text-[30px] max-md:text-[24px] font-semibold">{name}</div>
                  <div className="rl mt-1.5 text-[15px] text-[#5B6070] transition-colors duration-300">{role}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
