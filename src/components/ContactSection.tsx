"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  ChevronDown,
  Loader2,
  CheckCircle2,
  Building2,
  Clock,
} from "lucide-react";

const issueOptions = [
  "Depo & Stok Yönetimi (WMS)",
  "ISCC / Sürdürülebilirlik İzlenebilirliği",
  "Personel Takip & RFID Sistemi",
  "ERP / Süreç Yönetimi",
  "Donanım & Sensör Entegrasyonu",
  "SCADA / Endüstriyel Otomasyon",
  "IATF 16949 Denetim Hazırlığı",
  "Diğer / Özel Çözüm",
];

const contactInfo = [
  {
    icon: MapPin,
    color: "#3182CE",
    label: "Adres",
    value: "Fevzi Çakmak Mah. Medcezir Cd. KTM Plaza 2 Blok 10/112 Karatay / Konya",
    href: "https://maps.google.com/?q=KTM+Plaza+Karatay+Konya",
  },
  {
    icon: Phone,
    color: "#10B981",
    label: "Telefon",
    value: "+90 (332) XXX XX XX",
    href: "tel:+90332",
  },
  {
    icon: Mail,
    color: "#DD6B20",
    label: "E-posta",
    value: "info@vaviyen.com",
    href: "mailto:info@vaviyen.com",
  },
  {
    icon: Clock,
    color: "#00B5D8",
    label: "Çalışma Saatleri",
    value: "Pazartesi – Cuma: 08:30 – 18:00",
    href: null,
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [formState, setFormState] = useState({
    name: "",
    company: "",
    phone: "",
    issue: "",
    message: "",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-[#1A202C] border border-white/[0.08] rounded-xl px-4 py-3.5 text-[#E8EAF0] text-sm placeholder-[#4A5568] focus:outline-none focus:border-[#3182CE]/60 focus:bg-[#1E2533] transition-all duration-200";

  return (
    <section id="iletisim" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1115] to-[#111519]" />
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/3 w-[600px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-20"
        style={{ background: "#3182CE" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#1E2533] border border-white/[0.06] rounded-full px-4 py-1.5 mb-6">
            <Building2 className="w-3.5 h-3.5 text-[#DD6B20]" />
            <span className="text-[#DD6B20] text-xs font-semibold tracking-wider uppercase">
              Ücretsiz Tanı
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Süreçlerinizdeki tıkanıklığı bulmak için{" "}
            <span className="gradient-text">sisteminizin MR&apos;ını çekelim.</span>
          </h2>
          <p className="text-[#8892A4] text-lg max-w-2xl mx-auto leading-relaxed">
            Formu doldurun. Uzmanlarımız 24 saat içinde sisteminizi incelemek üzere sizinle
            iletişime geçsin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Info Cards */}
            {contactInfo.map((info) => {
              const Icon = info.icon;
              const content = (
                <div
                  className="flex items-start gap-4 p-5 rounded-xl transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, #1E2533 0%, #1A202C 100%)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${info.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: info.color }} />
                  </div>
                  <div>
                    <p className="text-[#8892A4] text-xs font-medium mb-0.5">{info.label}</p>
                    <p className="text-[#C1C8D4] text-sm font-medium leading-relaxed">
                      {info.value}
                    </p>
                  </div>
                </div>
              );

              return info.href ? (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="hover:scale-[1.01] transition-transform block"
                >
                  {content}
                </a>
              ) : (
                <div key={info.label}>{content}</div>
              );
            })}

            {/* Trust badge */}
            <div
              className="rounded-xl p-5 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #1E2533 0%, #1A202C 100%)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: "linear-gradient(90deg, transparent, #10B981, transparent)",
                }}
              />
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                <span className="text-white font-semibold text-sm">Taahhüdümüz</span>
              </div>
              <ul className="space-y-2">
                {[
                  "24 saat içinde geri dönüş",
                  "Sahaya inen ön analiz",
                  "Teklif öncesi ücretsiz konsültasyon",
                  "NDA ile gizlilik güvencesi",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[#8892A4] text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-7 lg:p-8 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #1E2533 0%, #1A202C 100%)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: "linear-gradient(90deg, transparent, #3182CE 40%, #00B5D8 60%, transparent)",
                }}
              />

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">Formunuz Alındı</h3>
                  <p className="text-[#8892A4] text-sm max-w-xs leading-relaxed">
                    Uzmanlarımız 24 saat içinde sisteminizi incelemek üzere sizinle iletişime
                    geçecek.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#8892A4] text-xs font-medium mb-2 tracking-wide">
                        Ad Soyad *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ahmet Yılmaz"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[#8892A4] text-xs font-medium mb-2 tracking-wide">
                        Şirket *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Şirket Adı"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#8892A4] text-xs font-medium mb-2 tracking-wide">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+90 5XX XXX XX XX"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  {/* Custom Select */}
                  <div className="relative">
                    <label className="block text-[#8892A4] text-xs font-medium mb-2 tracking-wide">
                      Hangi Konuda Sorun Yaşıyorsunuz? *
                    </label>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={`${inputClass} flex items-center justify-between text-left`}
                      style={{
                        color: formState.issue ? "#E8EAF0" : "#4A5568",
                      }}
                    >
                      <span>{formState.issue || "Konu seçin..."}</span>
                      <ChevronDown
                        className={`w-4 h-4 flex-shrink-0 ml-2 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                        style={{ color: "#8892A4" }}
                      />
                    </button>

                    {dropdownOpen && (
                      <div
                        className="absolute z-50 top-full left-0 right-0 mt-1 rounded-xl overflow-hidden shadow-2xl"
                        style={{
                          background: "#1E2533",
                          border: "1px solid rgba(49, 130, 206, 0.3)",
                          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                        }}
                      >
                        {issueOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setFormState({ ...formState, issue: opt });
                              setDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 text-sm text-[#8892A4] hover:text-white hover:bg-[#3182CE]/10 transition-colors duration-150"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[#8892A4] text-xs font-medium mb-2 tracking-wide">
                      Ek Bilgi (İsteğe bağlı)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Sürecinizi, kullandığınız mevcut sistemleri veya beklentilerinizi kısaca açıklayın..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || !formState.name || !formState.company || !formState.phone || !formState.issue}
                    className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#DD6B20] to-[#F6AD55] disabled:from-[#4A3520] disabled:to-[#5A4030] disabled:cursor-not-allowed hover:from-[#C05621] hover:to-[#DD6B20] text-white font-bold text-base py-4 rounded-xl transition-all duration-300 shadow-lg shadow-orange-900/25 hover:shadow-orange-700/35 hover:scale-[1.01]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Gönderiliyor...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Sisteminizi İnceletelim</span>
                      </>
                    )}
                  </button>

                  <p className="text-[#4A5568] text-xs text-center">
                    Formunuz gönderildikten sonra 24 saat içinde uzmanlarımız sizi arayacaktır.
                    Bilgileriniz gizli tutulur.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
