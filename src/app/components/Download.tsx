import { IconPaperPlane } from "./Icons";
import appIcon from "../../imports/icon-apps.png";

const steps = [
  { n: "i.", text: "Unduh berkas elevasi-v1.0.apk pada perangkat Android Anda." },
  { n: "ii.", text: "Buka Pengaturan → Keamanan → izinkan instalasi dari sumber tidak dikenal." },
  { n: "iii.", text: "Ketuk berkas .apk dan ikuti pemandu pemasangan yang lembut." },
  { n: "iv.", text: "Masuk dengan undangan dari orang yang kamu percaya, lalu — mulailah tumbuh." },
];

export function Download() {
  return (
    <section id="unduh" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-16 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div>
            <span
              className="tracking-[0.3em] uppercase text-[#C8A27A]"
              style={{ fontFamily: "Inter", fontSize: "10.5px", fontWeight: 500 }}
            >
              — unduhan
            </span>
            <h2
              className="mt-4 text-[#3A2A2F]"
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: "-0.015em",
              }}
            >
              Bawa <em style={{ fontWeight: 300 }}>Elevasi</em>
              <br /> ke dalam genggamanmu.
            </h2>

            <div className="mt-10 flex flex-col gap-5">
              <a
                href="https://teruntuk-almeira.my.id/elevasi-app/download/elevasi-v1.0.apk"
                className="group inline-flex items-center justify-between gap-4 rounded-2xl px-7 py-5 text-white transition-all hover:translate-y-[-2px] hover:shadow-[0_22px_44px_-16px_rgba(200,120,130,0.55)]"
                style={{
                  background: "linear-gradient(135deg, #D99BA8 0%, #C8A27A 100%)",
                }}
              >
                <div className="flex items-center gap-4">
                  <img src={appIcon} alt="" className="h-11 w-11 rounded-[28%] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.25)]" />
                  <div className="text-left">
                    <div
                      style={{
                        fontFamily: "Inter",
                        fontSize: "10.5px",
                        letterSpacing: "0.22em",
                        opacity: 0.85,
                      }}
                    >
                      UNDUH APK
                    </div>
                    <div style={{ fontFamily: "'Fraunces', serif", fontSize: "1.2rem" }}>
                      elevasi-v1.0.apk
                    </div>
                  </div>
                </div>
                <span
                  className="rounded-full border border-white/40 px-3 py-1"
                  style={{ fontFamily: "Inter", fontSize: "10px", letterSpacing: "0.15em" }}
                >
                  28.4 MB
                </span>
              </a>
              <div
                className="text-[#8C6F74]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "1.05rem",
                }}
              >
                SHA-256 diverifikasi · Android 9+ · tanpa iklan, selamanya.
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#EAD9DC] bg-white/60 p-8 backdrop-blur md:p-10">
            <div
              className="text-[#C8A27A]"
              style={{ fontFamily: "Inter", fontSize: "10.5px", letterSpacing: "0.25em" }}
            >
              PANDUAN INSTALASI MANUAL
            </div>
            <ol className="mt-6 space-y-5">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-5">
                  <span
                    className="flex-none text-[#C8A27A]"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontStyle: "italic",
                      fontSize: "1.2rem",
                      minWidth: "1.8rem",
                    }}
                  >
                    {s.n}
                  </span>
                  <span
                    className="text-[#4A3438]"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.1rem",
                      fontWeight: 300,
                      lineHeight: 1.5,
                    }}
                  >
                    {s.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
