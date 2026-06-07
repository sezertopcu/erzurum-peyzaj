"use client";

import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Leaf,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const whatsappUrl =
  "https://wa.me/905536880325?text=Merhaba%20Erzurum%20Peyzaj%20hizmetleri%20hakkinda%20bilgi%20almak%20istiyorum";

const services = [
  {
    image: "/mezar-bakimi.webp",
    title: "Mezar Bakımı",
    text: "Mezar temizliği, çiçeklendirme ve düzenli bakım hizmetleri.",
  },
  {
    image: "/bahce-agac-hizmetleri.webp",
    title: "Bahçe & Ağaç Hizmetleri",
    text: "Ağaç dikimi, budama, çim biçme ve çevre düzenleme.",
  },
  {
    image: "/depo-alan-temizligi.webp",
    title: "Depo & Alan Temizliği",
    text: "Depo, garaj ve açık alan temizlik hizmetleri.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <Leaf size={40} className="text-green-700" />
            <div>
              <h1 className="text-2xl font-black">Erzurum Peyzaj</h1>
              <p className="text-sm font-semibold text-green-700">
                Mezar • Bahçe • Temizlik
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-green-700 px-7 py-3 font-black text-white"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section
        className="relative overflow-hidden border-b bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.webp')" }}
      >
        <div className="absolute inset-0 bg-white/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-green-50/90 px-5 py-2 font-bold text-green-700 shadow-sm backdrop-blur">
              <BadgeCheck />
              Erzurum ve çevresinde hizmet
            </div>

            <h2 className="text-5xl font-black leading-tight md:text-6xl">
              Sevdiklerinizin Hatırasına
              <span className="text-green-700"> Özenle Bakıyoruz</span>
            </h2>

            <p className="mt-6 text-xl leading-9 text-gray-600">
              Mezar bakımı, çiçeklendirme, ağaç dikimi, bahçe düzenleme ve
              temizlik hizmetleriyle profesyonel çözümler sunuyoruz.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex gap-2 rounded-full bg-green-700 px-8 py-4 font-black text-white shadow-lg transition hover:bg-green-800"
              >
                <MessageCircle />
                WhatsApp ile iletişime geç
              </a>

              <a
                href="#hizmetler"
                className="flex gap-2 rounded-full border border-slate-900/20 bg-white/80 px-8 py-4 font-black shadow-sm backdrop-blur transition hover:bg-white"
              >
                Hizmetler
                <ArrowRight />
              </a>
            </div>
          </div>

          <div className="rounded-[40px] bg-white/45 p-12 shadow-2xl backdrop-blur-md">
            <ShieldCheck size={75} className="text-green-700" />
            <h2 className="mt-5 text-4xl font-black">
              Güvenilir ve Özenli Hizmet
            </h2>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              Yapılan işlemler sonrası fotoğraflı bilgilendirme ile içiniz rahat
              olsun.
            </p>
          </div>
        </div>
      </section>

      <section id="hizmetler" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="mb-12 text-5xl font-black">Hizmetlerimiz</h2>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[32px] bg-white shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-3xl font-black">{item.title}</h3>
                  <p className="mt-4 leading-7 text-gray-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="mb-10 text-4xl font-black">Neden Erzurum Peyzaj?</h2>

        {[
          "Özenli çalışma",
          "Güvenilir hizmet",
          "Zamanında teslim",
          "Fotoğraflı bilgilendirme",
          "Uygun fiyat",
        ].map((x) => (
          <p key={x} className="mb-5 flex items-center gap-3 text-xl">
            <CheckCircle2 className="text-green-700" />
            {x}
          </p>
        ))}
      </section>

      <footer className="bg-slate-950 p-12 text-white">
        <h2 className="text-3xl font-black">Erzurum Peyzaj</h2>
        <p className="mt-4">
          Profesyonel mezar temizliği, bahçe bakımı ve temizlik hizmetleri.
        </p>
        <p className="mt-5 flex gap-2">
          <Phone />
          0553 688 03 25
        </p>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 rounded-full bg-green-600 p-5 text-white shadow-xl"
      >
        <MessageCircle />
      </a>
    </main>
  );
}
