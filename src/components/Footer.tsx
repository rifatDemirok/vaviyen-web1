import { MapPin, Mail, Link2, X, ArrowRight } from "lucide-react";

const footerLinks = {
  solutions: [
    { label: "Vaviyen WMS", href: "#cozumler" },
    { label: "Vaviyen Green (ISCC)", href: "#cozumler" },
    { label: "Vaviyen HR (RFID)", href: "#cozumler" },
    { label: "Vaviyen Custom ERP", href: "#cozumler" },
  ],
  company: [
    { label: "Yaklaşımımız", href: "#yaklasim" },
    { label: "Vaka Analizleri", href: "#metrikler" },
    { label: "İletişim", href: "#iletisim" },
  ],
  certifications: [
    "IATF 16949 Uyumlu",
    "ISCC EU Onaylı",
    "ISCC Plus Onaylı",
    "ISO 9001 Süreç Standartları",
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0D11] border-t border-white/[0.05]">
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(49,130,206,0.4), rgba(0,181,216,0.4), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00B5D8] to-[#3182CE] rounded-lg" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-sm tracking-wider">V</span>
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg tracking-[0.08em] uppercase">
                  Vaviyen
                </span>
                <span className="text-[#8892A4] text-[9px] tracking-[0.2em] uppercase font-medium">
                  Mühendislik
                </span>
              </div>
            </div>

            <p className="text-[#8892A4] text-sm leading-relaxed mb-6">
              Konya merkezli, uçtan uca donanım ve yazılım mühendisliği. Kablolamadan
              karbon raporuna tek kaynak.
            </p>

            <div className="flex items-start gap-2.5 mb-3">
              <MapPin className="w-4 h-4 text-[#3182CE] mt-0.5 flex-shrink-0" />
              <address className="not-italic text-[#8892A4] text-xs leading-relaxed">
                Fevzi Çakmak Mah. Medcezir Cd.
                <br />
                KTM Plaza 2 Blok 10/112
                <br />
                Karatay / Konya
              </address>
            </div>

            <a
              href="mailto:info@vaviyen.com"
              className="flex items-center gap-2.5 text-[#8892A4] hover:text-[#00B5D8] text-xs transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@vaviyen.com
            </a>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">
              Çözümlerimiz
            </h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#8892A4] hover:text-[#00B5D8] text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">Kurumsal</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#8892A4] hover:text-[#00B5D8] text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications & CTA */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 tracking-wide">
              Sertifikasyon & Uyum
            </h4>
            <ul className="space-y-2.5 mb-7">
              {footerLinks.certifications.map((cert) => (
                <li
                  key={cert}
                  className="flex items-center gap-2 text-[#8892A4] text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>

            <a
              href="#iletisim"
              className="group flex items-center justify-center gap-2 bg-gradient-to-r from-[#DD6B20] to-[#F6AD55] hover:from-[#C05621] hover:to-[#DD6B20] text-white font-semibold text-sm px-5 py-3 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Analiz Talep Et
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-[#4A5568] text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Vaviyen Mühendislik. Tüm hakları saklıdır.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-[#8892A4] hover:text-[#00B5D8] hover:border-[#00B5D8]/30 transition-all"
            >
              <Link2 className="w-4 h-4" />
            </a>
            <a
              href="#"
              aria-label="Twitter / X"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-[#8892A4] hover:text-[#00B5D8] hover:border-[#00B5D8]/30 transition-all"
            >
              <X className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="text-[#4A5568] hover:text-[#8892A4] text-xs transition-colors">
              Gizlilik Politikası
            </a>
            <span className="text-[#4A5568] text-xs">·</span>
            <a href="#" className="text-[#4A5568] hover:text-[#8892A4] text-xs transition-colors">
              KVKK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
