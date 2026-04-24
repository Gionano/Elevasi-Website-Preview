import { IconShield, IconDocker, IconCloud } from "./Icons";

export function Privacy() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div
          className="relative overflow-hidden rounded-[40px] border border-[#EAD9DC] px-8 py-16 md:px-20 md:py-24"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, #F1E4EC 0%, transparent 50%), radial-gradient(circle at 85% 80%, #F4E1D2 0%, transparent 55%), #FDF9F3",
          }}
        >
          <div className="pointer-events-none absolute -right-10 -top-10">
            <IconCloud className="h-48 w-48 text-white opacity-70" />
          </div>

          <div className="relative grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <span
                className="tracking-[0.3em] uppercase text-[#C8A27A]"
                style={{ fontFamily: "Inter", fontSize: "10.5px", fontWeight: 500 }}
              >
                — privasi & infrastruktur
              </span>
              <h2
                className="mt-4 text-[#3A2A2F]"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(1.9rem, 4vw, 3rem)",
                  fontWeight: 300,
                  lineHeight: 1.05,
                  letterSpacing: "-0.015em",
                }}
              >
                Data Anda,
                <br />
                <em style={{ fontWeight: 300 }}>server Anda.</em>
              </h2>
              <p
                className="mt-6 max-w-lg text-[#6B5257]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.2rem",
                  fontWeight: 300,
                  lineHeight: 1.55,
                }}
              >
                Elevasi bersifat <em>self-hosted</em>. Tidak ada pihak ketiga yang mengintip
                percakapan kalian — keamanan privat dijaga melalui infrastruktur lokal dan kontainer Docker.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="flex items-start gap-4 rounded-2xl border border-[#EAD9DC] bg-white/70 p-5 backdrop-blur">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F4E1E5] text-[#8C6F74]">
                  <IconShield className="h-6 w-6" />
                </div>
                <div>
                  <div
                    className="text-[#3A2A2F]"
                    style={{ fontFamily: "'Fraunces', serif", fontSize: "1.05rem" }}
                  >
                    End-to-end lokal
                  </div>
                  <div
                    className="text-[#8C6F74]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.98rem" }}
                  >
                    Semua pesan tersimpan di server yang kamu kendalikan.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-[#EAD9DC] bg-white/70 p-5 backdrop-blur">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#EDE4F3] text-[#8C6F74]">
                  <IconDocker className="h-6 w-6" />
                </div>
                <div>
                  <div
                    className="text-[#3A2A2F]"
                    style={{ fontFamily: "'Fraunces', serif", fontSize: "1.05rem" }}
                  >
                    Docker ready
                  </div>
                  <div
                    className="text-[#8C6F74]"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.98rem" }}
                  >
                    Satu perintah <code className="rounded bg-[#F6EEF0] px-1.5 py-0.5 text-[0.8rem]">docker compose up</code> untuk berjalan.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
