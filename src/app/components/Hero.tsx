import { IconPaperPlane, IconStar } from "./Icons";
import appIcon from "../../imports/icon-apps.png";

export function Hero() {
  return (
    <section className="relative px-6 pt-16 pb-28 md:pt-20 md:pb-40">
      <div className="mx-auto max-w-5xl text-center">
        <div className="relative mx-auto mb-10 w-fit">
          <div
            className="absolute inset-0 -z-10 rounded-[38%] blur-2xl opacity-70"
            style={{
              background:
                "radial-gradient(circle, #F4C9D2 0%, #E4D4EF 50%, transparent 75%)",
              transform: "scale(1.4)",
            }}
          />
          <img
            src={appIcon}
            alt="Elevasi"
            className="h-28 w-28 rounded-[30%] shadow-[0_24px_50px_-18px_rgba(200,120,130,0.6)] md:h-32 md:w-32"
            style={{ border: "1px solid rgba(255,255,255,0.6)" }}
          />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#E8D3D8] bg-white/60 px-4 py-1.5 backdrop-blur-sm">
          <IconStar className="h-3 w-3 text-[#C8A27A]" />
          <span
            className="tracking-[0.22em] uppercase text-[#7E5E5E]"
            style={{ fontFamily: "Inter", fontSize: "10.5px", fontWeight: 500 }}
          >
            Elevasi · Versi 1.0
          </span>
          <IconStar className="h-3 w-3 text-[#C8A27A]" />
        </div>

        <h1
          className="mt-10 text-[#3A2A2F] leading-[0.98]"
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 300,
            fontSize: "clamp(2.4rem, 6.2vw, 5.4rem)",
            letterSpacing: "-0.02em",
          }}
        >
          Elevasi<span className="text-[#C8A27A]">.</span>
          <br />
          <span style={{ fontStyle: "italic", fontWeight: 300 }}>Ruang Tumbuh</span> di Bawah
          <br />
          <span className="relative inline-block">
            Pintu Langit
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M2 8 Q75 2 150 6 T298 5"
                stroke="#D9A9A9"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p
          className="mx-auto mt-10 max-w-xl text-[#6B5257]"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.3rem",
            fontWeight: 300,
            lineHeight: 1.55,
          }}
        >
          Aplikasi refleksi diri dan koneksi dua arah —
          <br className="hidden md:block" /> dirancang untuk kedewasaan emosional.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#unduh"
            className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-white transition-all hover:translate-y-[-2px] hover:shadow-[0_18px_40px_-12px_rgba(200,120,130,0.55)]"
            style={{
              background:
                "linear-gradient(135deg, #D99BA8 0%, #C8A27A 100%)",
              fontFamily: "Inter",
              fontSize: "14px",
              letterSpacing: "0.04em",
            }}
          >
            <IconPaperPlane className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            Unduh APK (v1.0)
          </a>
          <a
            href="#fitur"
            className="inline-flex items-center gap-2 text-[#7E5E5E] transition-colors hover:text-[#3A2A2F]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "1.15rem",
            }}
          >
            jelajahi filosofinya
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        <div className="mt-20 flex items-center justify-center gap-8 opacity-70">
          <div
            className="h-px w-16"
            style={{ background: "linear-gradient(90deg, transparent, #C8A27A, transparent)" }}
          />
          <span
            className="tracking-[0.3em] uppercase text-[#7E5E5E]"
            style={{ fontFamily: "Inter", fontSize: "10px" }}
          >
            sebuah pintu · sebuah ruang · sebuah kita
          </span>
          <div
            className="h-px w-16"
            style={{ background: "linear-gradient(90deg, transparent, #C8A27A, transparent)" }}
          />
        </div>
      </div>
    </section>
  );
}
