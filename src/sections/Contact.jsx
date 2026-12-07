import React from 'react';

const phoneNumber = '6282299958955';
const message = 'Halo PT. Sumber Cahaya Timur, saya ingin bertanya mengenai layanan Anda.';
const email = 'sumbercahayatimur88@gmail.com';
const subject = 'Pertanyaan mengenai PT. Sumber Cahaya Timur';
const body = 'Halo PT. Sumber Cahaya Timur,%0D%0A%0D%0ASaya ingin bertanya mengenai...';

const contacts = [
  { title: 'Alamat', href: 'https://maps.app.goo.gl/1hYzfWX1VSeqAqAj8?g_st=ic', text: <>Perum Lestari Land Blok E No. 3<br />Kel. Talete Dua, Kec. Tomohon Tengah, Kota Tomohon 95442</>, hint: 'Klik untuk buka Maps' },
  { title: 'Telepon', href: `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, text: '+62 822-9995-8955', hint: 'Klik untuk chat WhatsApp' },
  { title: 'Email', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${body}`, text: email, hint: 'Klik untuk kirim email' },
];

export default function Contact() {
  return (
    <section id="contact" data-sec className="p-6 max-md:p-3 min-[1360px]:pl-[136px]">
      <div data-fx="wipe" className="bg-[#1F3FB0] text-white rounded-[10px] pt-[120px] pb-[104px] max-md:pt-20 max-md:pb-16">
        <div className="wrap md:pl-[152px] min-[1360px]:pl-[120px]">
          <h2 className="d text-[112px] max-md:text-[40px] font-semibold leading-[0.95] mb-20 max-md:mb-12">Hubungi Kami</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-12 gap-y-10 border-t border-white/30 pt-9">
            {contacts.map((c) => (
              <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" className="lk block text-white">
                <div className="d text-[26px] font-semibold flex items-center gap-2.5">
                  {c.title}
                  <svg className="ar" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M7 17L17 7M9 7h8v8" /></svg>
                </div>
                <p className="mt-3.5 text-[17px] leading-[1.6] text-[#DDE3F8] [overflow-wrap:anywhere]">{c.text}</p>
                <p className="mt-3 text-sm underline underline-offset-4">{c.hint}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
