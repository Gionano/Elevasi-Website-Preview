export function Footer() {
  return (
    <footer className="relative px-6 pb-16 pt-8">
      <div className="mx-auto max-w-6xl">
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, #E3CBD0 20%, #E3CBD0 80%, transparent)",
          }}
        />
        <div className="mt-10 flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div
            className="text-[#3A2A2F]"
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "1.3rem",
              letterSpacing: "-0.01em",
            }}
          >
            Elevasi<span className="text-[#C8A27A]">.</span>
          </div>
          <p
            className="max-w-md text-[#7E5E5E]"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "1.05rem",
              lineHeight: 1.5,
            }}
          >
            Dibuat dengan dedikasi untuk <span className="text-[#C8A27A]">Almeira Dewi</span>. Versi 1.0.
          </p>
          <div
            className="text-[#8C6F74]"
            style={{ fontFamily: "Inter", fontSize: "10.5px", letterSpacing: "0.25em" }}
          >
            ⟡ MMXXVI
          </div>
        </div>
      </div>
    </footer>
  );
}
