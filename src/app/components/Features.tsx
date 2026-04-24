import { IconPresence, IconGate, IconLock, IconPlant } from "./Icons";
import type { ReactNode } from "react";

type Feature = {
  icon: ReactNode;
  tag: string;
  title: string;
  desc: string;
  accent: string;
};

const features: Feature[] = [
  {
    icon: <IconPresence className="h-8 w-8" />,
    tag: "01",
    title: "Shared Presence",
    desc: "Update status real-time dan reaction emoji ringan — sebuah cara tenang untuk tetap terhubung tanpa perlu banyak kata.",
    accent: "#F4C9D2",
  },
  {
    icon: <IconGate className="h-8 w-8" />,
    tag: "02",
    title: "Gerbang Langit",
    desc: "Koleksi kutipan harian yang berotasi setiap fajar. Sebuah ayat kecil yang membuka hari dengan perlahan.",
    accent: "#E4D4EF",
  },
  {
    icon: <IconLock className="h-8 w-8" />,
    tag: "03",
    title: "Ruang Dialog Terkunci",
    desc: "Tempat khusus untuk refleksi mingguan dua arah — pertanyaan yang dalam, jawaban yang jujur, hanya untuk berdua.",
    accent: "#F5D9C4",
  },
  {
    icon: <IconPlant className="h-8 w-8" />,
    tag: "04",
    title: "Co-op Virtual Plant",
    desc: "Rawat tanaman digital bersama. Level dan EXP-nya tumbuh sebagai simbol perlahan dari hubungan yang dijaga.",
    accent: "#D9E6D4",
  },
];

export function Features() {
  return (
    <section id="fitur" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span
              className="tracking-[0.3em] uppercase text-[#C8A27A]"
              style={{ fontFamily: "Inter", fontSize: "10.5px", fontWeight: 500 }}
            >
              — empat ruang, satu langit
            </span>
            <h2
              className="mt-4 max-w-xl text-[#3A2A2F]"
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
                fontWeight: 300,
                letterSpacing: "-0.015em",
                lineHeight: 1.05,
              }}
            >
              Fitur yang terasa seperti <em style={{ fontWeight: 300 }}>puisi</em>,
              <br /> bukan notifikasi.
            </h2>
          </div>
          <p
            className="max-w-sm text-[#6B5257]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.15rem",
              fontWeight: 300,
              lineHeight: 1.55,
            }}
          >
            Setiap ruang dirancang perlahan — untuk kehadiran yang hangat, bukan sekadar interaksi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {features.map((f) => (
            <article
              key={f.tag}
              className="group relative overflow-hidden rounded-[28px] border border-[#EAD9DC] bg-white/55 p-9 backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white/80 hover:shadow-[0_30px_60px_-30px_rgba(180,120,130,0.3)]"
            >
              <div
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-50 blur-2xl transition-opacity group-hover:opacity-80"
                style={{ background: f.accent }}
              />
              <div className="relative flex items-start justify-between">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#EAD9DC] bg-white text-[#8C6F74]"
                  style={{ boxShadow: "inset 0 1px 0 #fff, 0 10px 24px -16px rgba(140,100,110,0.4)" }}
                >
                  {f.icon}
                </div>
                <span
                  className="text-[#C8A27A]"
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontStyle: "italic",
                    fontSize: "1.4rem",
                    fontWeight: 300,
                  }}
                >
                  {f.tag}
                </span>
              </div>
              <h3
                className="relative mt-10 text-[#3A2A2F]"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "1.7rem",
                  fontWeight: 400,
                  letterSpacing: "-0.01em",
                }}
              >
                {f.title}
              </h3>
              <p
                className="relative mt-3 max-w-md text-[#6B5257]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.1rem",
                  fontWeight: 300,
                  lineHeight: 1.55,
                }}
              >
                {f.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
