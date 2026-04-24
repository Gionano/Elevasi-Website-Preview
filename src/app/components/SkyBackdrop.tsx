export function SkyBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, #F7D5DC 0%, transparent 55%), radial-gradient(ellipse at 90% 10%, #E0D4EC 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, #F9E9E0 0%, transparent 60%), linear-gradient(180deg, #FBF7F1 0%, #FBF4EE 100%)",
        }}
      />
      <svg className="absolute top-10 left-[8%] w-40 opacity-60" viewBox="0 0 200 80" fill="none">
        <path d="M20 50 Q30 30 55 35 Q70 15 95 28 Q115 18 130 35 Q160 30 175 50 Q160 65 130 60 Q115 70 95 60 Q70 70 55 60 Q30 65 20 50Z" fill="#fff" opacity="0.85" />
      </svg>
      <svg className="absolute top-32 right-[12%] w-52 opacity-50" viewBox="0 0 200 80" fill="none">
        <path d="M20 50 Q30 30 55 35 Q70 15 95 28 Q115 18 130 35 Q160 30 175 50 Q160 65 130 60 Q115 70 95 60 Q70 70 55 60 Q30 65 20 50Z" fill="#fff" />
      </svg>
      <svg className="absolute bottom-40 left-[60%] w-32 opacity-40" viewBox="0 0 200 80" fill="none">
        <path d="M20 50 Q30 30 55 35 Q70 15 95 28 Q115 18 130 35 Q160 30 175 50 Q160 65 130 60 Q115 70 95 60 Q70 70 55 60 Q30 65 20 50Z" fill="#fff" />
      </svg>
      <div
        className="absolute inset-0 mix-blend-soft-light opacity-[0.15]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />
    </div>
  );
}
