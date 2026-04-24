import shot1 from "../../imports/Screenshot_2026.04.23_18.10.48.png";
import shot2 from "../../imports/Screenshot_2026.04.23_18.11.07.png";
import shot3 from "../../imports/Screenshot_2026.04.23_18.11.16.png";
import shot4 from "../../imports/Screenshot_2026.04.23_18.11.24.png";
import shot5 from "../../imports/Screenshot_2026.04.23_18.11.37.png";

const shots = [
  { src: shot1, label: "Shared Presence", caption: "ritme dua arah yang tenang" },
  { src: shot4, label: "Gerbang Langit", caption: "kutipan yang berotasi tiap fajar" },
  { src: shot5, label: "Ruang Dialog", caption: "refleksi mingguan berdua" },
  { src: shot2, label: "Virtual Plant", caption: "tumbuh bersama, perlahan" },
  { src: shot3, label: "Mading", caption: "catatan kecil, tersinkron" },
];

function Phone({
  src,
  rotate,
  translateY,
  z,
}: {
  src: string;
  rotate: number;
  translateY: number;
  z: number;
}) {
  return (
    <div
      className="relative"
      style={{
        transform: `rotate(${rotate}deg) translateY(${translateY}px)`,
        zIndex: z,
      }}
    >
      <div
        className="relative rounded-[38px] p-[6px]"
        style={{
          background: "linear-gradient(160deg, #3D2A2F 0%, #1F1316 100%)",
          boxShadow:
            "0 40px 70px -30px rgba(80,40,50,0.55), inset 0 1px 0 rgba(255,255,255,0.15)",
        }}
      >
        <div className="relative overflow-hidden rounded-[32px] bg-white">
          <img src={src} alt="" className="block h-[440px] w-[210px] object-cover" />
          <div
            className="pointer-events-none absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full"
            style={{ background: "#1F1316" }}
          />
        </div>
      </div>
    </div>
  );
}

export function AppGallery() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <span
            className="tracking-[0.3em] uppercase text-[#C8A27A]"
            style={{ fontFamily: "Inter", fontSize: "10.5px", fontWeight: 500 }}
          >
            — intip ke dalam aplikasi
          </span>
          <h2
            className="mt-4 text-[#3A2A2F]"
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
            }}
          >
            Lima layar,
            <br />
            <em style={{ fontWeight: 300 }}>satu ritme</em> yang sama.
          </h2>
        </div>

        <div className="relative mx-auto flex h-[520px] items-center justify-center">
          <div
            className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #F4C9D2 0%, #E4D4EF 45%, transparent 70%)",
              opacity: 0.55,
            }}
          />

          <div className="relative hidden items-end gap-[-10px] md:flex">
            <Phone src={shots[0].src} rotate={-10} translateY={40} z={1} />
            <div className="-ml-6">
              <Phone src={shots[1].src} rotate={-4} translateY={10} z={2} />
            </div>
            <div className="-ml-6">
              <Phone src={shots[2].src} rotate={0} translateY={-10} z={3} />
            </div>
            <div className="-ml-6">
              <Phone src={shots[3].src} rotate={4} translateY={10} z={2} />
            </div>
            <div className="-ml-6">
              <Phone src={shots[4].src} rotate={10} translateY={40} z={1} />
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-6 md:hidden">
            {shots.map((s) => (
              <div key={s.label} className="flex-none">
                <Phone src={s.src} rotate={0} translateY={0} z={1} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-y-6 md:grid-cols-5 md:gap-2">
          {shots.map((s) => (
            <div key={s.label} className="text-center md:px-3">
              <div
                className="text-[#3A2A2F]"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "1.05rem",
                  fontWeight: 400,
                }}
              >
                {s.label}
              </div>
              <div
                className="mt-1 text-[#8C6F74]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "0.98rem",
                }}
              >
                {s.caption}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
