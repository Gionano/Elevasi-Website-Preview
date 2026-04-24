import appIcon from "../imports/icon-apps.png";
import { SkyBackdrop } from "./components/SkyBackdrop";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { AppGallery } from "./components/AppGallery";
import { MadingShowcase } from "./components/MadingShowcase";
import { Privacy } from "./components/Privacy";
import { Download } from "./components/Download";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <SkyBackdrop />
      <div className="relative">
        <nav className="flex items-center justify-between px-6 pt-8 md:px-12">
          <div className="flex items-center gap-3">
            <img src={appIcon} alt="" className="h-8 w-8 rounded-[28%] shadow-sm" />
            <div
              className="text-[#3A2A2F]"
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "1.2rem",
                letterSpacing: "-0.01em",
              }}
            >
              Elevasi<span className="text-[#C8A27A]">.</span>
            </div>
          </div>
          <div
            className="hidden items-center gap-8 text-[#6B5257] md:flex"
            style={{ fontFamily: "Inter", fontSize: "12px", letterSpacing: "0.15em" }}
          >
            <a href="#fitur" className="uppercase transition-colors hover:text-[#3A2A2F]">Fitur</a>
            <a href="#unduh" className="uppercase transition-colors hover:text-[#3A2A2F]">Unduh</a>
          </div>
          <div
            className="text-[#C8A27A]"
            style={{ fontFamily: "Inter", fontSize: "10.5px", letterSpacing: "0.25em" }}
          >
            v1.0
          </div>
        </nav>
        <Hero />
        <Features />
        <AppGallery />
        <MadingShowcase />
        <Privacy />
        <Download />
        <Footer />
      </div>
    </div>
  );
}
