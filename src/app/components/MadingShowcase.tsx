import { useState, useRef } from "react";

type Note = {
  id: number;
  text: string;
  author: string;
  color: string;
  rotate: number;
  x: number;
  y: number;
};

const initialNotes: Note[] = [
  { id: 1, text: "hari ini aku bangga padamu 🌷", author: "— A", color: "#F6C8D1", rotate: -4, x: 6, y: 8 },
  { id: 2, text: "jangan lupa minum air hangat", author: "— M", color: "#E4D4EF", rotate: 3, x: 38, y: 12 },
  { id: 3, text: "pulang pelan-pelan saja ya", author: "— A", color: "#F5E3C9", rotate: -2, x: 66, y: 6 },
  { id: 5, text: "Kakak, juga semangat ya", author: "— A", color: "#F6C8D1", rotate: -3, x: 48, y: 54 },
  { id: 6, text: "tanamannya level 4 sekarang 🌱", author: "— M", color: "#E4D4EF", rotate: 4, x: 72, y: 48 },
];

export function MadingShowcase() {
  const [notes, setNotes] = useState(initialNotes);
  const [dragging, setDragging] = useState<number | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const offset = useRef({ x: 0, y: 0 });

  const onPointerDown = (e: React.PointerEvent, id: number) => {
    const note = notes.find((n) => n.id === id);
    if (!note || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const nx = (note.x / 100) * rect.width;
    const ny = (note.y / 100) * rect.height;
    offset.current = { x: e.clientX - rect.left - nx, y: e.clientY - rect.top - ny };
    setDragging(id);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging === null || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left - offset.current.x) / rect.width) * 100;
    const y = ((e.clientY - rect.top - offset.current.y) / rect.height) * 100;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === dragging
          ? { ...n, x: Math.max(0, Math.min(82, x)), y: Math.max(0, Math.min(78, y)) }
          : n,
      ),
    );
  };

  const onPointerUp = () => setDragging(null);

  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <span
            className="tracking-[0.3em] uppercase text-[#C8A27A]"
            style={{ fontFamily: "Inter", fontSize: "10.5px", fontWeight: 500 }}
          >
            — mading interaktif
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
            Papan kayu kecil,
            <br />
            <em style={{ fontWeight: 300 }}>pesan-pesan</em> yang berpindah.
          </h2>
          <p
            className="mt-5 max-w-lg text-[#6B5257]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.15rem",
              fontWeight: 300,
              lineHeight: 1.55,
            }}
          >
            Tempel catatan, geser dengan jemari, biarkan terlihat di layar berdua — tersinkron dalam hitungan detik.
          </p>
        </div>

        <div
          ref={boardRef}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          className="relative mx-auto h-[520px] w-full select-none overflow-hidden rounded-[32px] border-[10px] border-[#C6A079] shadow-[inset_0_0_80px_rgba(100,60,40,0.18),0_40px_80px_-40px_rgba(100,60,40,0.5)]"
          style={{
            background:
              "repeating-linear-gradient(90deg, #D7B58A 0px, #CFA97D 2px, #D7B58A 4px, #C9A075 8px), linear-gradient(180deg, #D7B58A, #C19A6B)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
              mixBlendMode: "multiply",
            }}
          />

          <div
            className="pointer-events-none absolute left-6 top-4 rounded-full bg-white/70 px-3 py-1 backdrop-blur"
            style={{ fontFamily: "Inter", fontSize: "10px", letterSpacing: "0.2em" }}
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] animate-pulse rounded-full bg-[#C85E6E]" />
            <span className="text-[#6B4A4A]">SINKRONISASI REAL-TIME VIA WEBSOCKET</span>
          </div>

          {notes.map((n) => (
            <div
              key={n.id}
              onPointerDown={(e) => onPointerDown(e, n.id)}
              className="absolute cursor-grab touch-none transition-shadow active:cursor-grabbing"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                transform: `rotate(${n.rotate}deg)`,
                transition: dragging === n.id ? "none" : "transform 0.3s ease",
                zIndex: dragging === n.id ? 50 : 10,
                filter:
                  dragging === n.id
                    ? "drop-shadow(0 24px 20px rgba(60,30,30,0.35))"
                    : "drop-shadow(0 10px 14px rgba(60,30,30,0.2))",
              }}
            >
              <div
                className="relative w-48 p-5"
                style={{
                  background: n.color,
                  clipPath: "polygon(0 4%, 100% 0, 98% 100%, 2% 96%)",
                }}
              >
                <div
                  className="absolute left-1/2 -top-2 h-4 w-4 -translate-x-1/2 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 30% 30%, #D94A4A, #8A1F1F)",
                    boxShadow: "0 2px 3px rgba(0,0,0,0.3)",
                  }}
                />
                <p
                  className="text-[#4A2F33]"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    lineHeight: 1.35,
                  }}
                >
                  {n.text}
                </p>
                <p
                  className="mt-3 text-[#7A4F4F]"
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontStyle: "italic",
                    fontSize: "0.85rem",
                  }}
                >
                  {n.author}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p
          className="mt-5 text-center text-[#8C6F74]"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "1rem",
          }}
        >
          ⟡ coba geser catatan di atas — pindahkan ke mana pun hatimu ingin menaruhnya ⟡
        </p>
      </div>
    </section>
  );
}
