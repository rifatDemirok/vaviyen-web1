"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Package,
  Leaf,
  Users,
  Layers,
  ChevronRight,
  CheckCircle2,
  Zap,
  BarChart3,
  Wifi,
  Shield,
  Database,
  Activity,
} from "lucide-react";

const solutions = [
  {
    id: "wms",
    tag: "WMS",
    tagColor: "#3182CE",
    tagBg: "rgba(49, 130, 206, 0.12)",
    accentColor: "#3182CE",
    accentGlow: "rgba(49, 130, 206, 0.15)",
    borderHover: "rgba(49, 130, 206, 0.4)",
    icon: Package,
    title: "Vaviyen WMS",
    subtitle: "Depo & Üretim Yönetim Sistemi",
    description:
      "IATF 16949 uyumlu, otomotiv yedek parça sektörünün tüm gereksinimlerini karşılayan, sıfır hata toleranslı depo ve üretim yönetim sistemi.",
    features: [
      "Lot/Batch bazlı tam izlenebilirlik",
      "Gerçek zamanlı lokasyon yönetimi",
      "Üretim entegrasyonu & QC modülü",
      "IATF 16949 denetim hazırlık raporu",
      "Barkod / RFID donanım entegrasyonu",
      "Müşteri bazlı ambalaj kuralları",
    ],
    forWhom: "Otomotiv & Yedek Parça",
    metricLabel: "Stok Hata Payı",
    metricValue: "0",
    metricUnit: "Kayıt",
    infoIcon: BarChart3,
  },
  {
    id: "green",
    tag: "ISCC",
    tagColor: "#10B981",
    tagBg: "rgba(16, 185, 129, 0.12)",
    accentColor: "#10B981",
    accentGlow: "rgba(16, 185, 129, 0.15)",
    borderHover: "rgba(16, 185, 129, 0.4)",
    icon: Leaf,
    title: "Vaviyen Green",
    subtitle: "ISCC & Sürdürülebilirlik İzlenebilirlik Platformu",
    description:
      "Avrupa ve Arap yarımadası ihracatçıları için sensörden karbon hesabına uzanan tam entegre ISCC EU/Plus izlenebilirlik ve GHG raporlama altyapısı.",
    features: [
      "ISCC EU & ISCC Plus sertifikasyon desteği",
      "Kütle dengesi (Mass Balance) motoru",
      "GHG / Karbon ayak izi hesaplama",
      "Sensör → SCADA → Rapor entegrasyonu",
      "Denetimden %100 geçme garantisi",
      "AB ve Körfez pazarı uyum raporları",
    ],
    forWhom: "Geri Dönüşüm & İhracat",
    metricLabel: "Denetim Hazırlık",
    metricValue: "-80%",
    metricUnit: "Süre",
    infoIcon: Activity,
  },
  {
    id: "hr",
    tag: "RFID HR",
    tagColor: "#00B5D8",
    tagBg: "rgba(0, 181, 216, 0.12)",
    accentColor: "#00B5D8",
    accentGlow: "rgba(0, 181, 216, 0.15)",
    borderHover: "rgba(0, 181, 216, 0.4)",
    icon: Users,
    title: "Vaviyen HR",
    subtitle: "Beacon & RFID İnsan Kaynakları Platformu",
    description:
      "Bileklik tabanlı gerçek zamanlı personel konumlama (RTLS), AI destekli vardiya planlama ve yetki alanı kontrolü ile endüstriyel güvenliği bir üst seviyeye taşıyoruz.",
    features: [
      "UWB/BLE bileklik tabanlı RTLS",
      "Gerçek zamanlı yetki alanı kontrolü",
      "AI destekli vardiya optimizasyonu",
      "Dijital puantaj & devamsızlık takibi",
      "Acil durum personel sayımı",
      "Tehlikeli bölge ihlal alarmı",
    ],
    forWhom: "Ağır Sanayi & Fabrika",
    metricLabel: "Konum Doğruluğu",
    metricValue: "%100",
    metricUnit: "İzlenebilirlik",
    infoIcon: Wifi,
  },
  {
    id: "erp",
    tag: "ERP",
    tagColor: "#DD6B20",
    tagBg: "rgba(221, 107, 32, 0.12)",
    accentColor: "#DD6B20",
    accentGlow: "rgba(221, 107, 32, 0.15)",
    borderHover: "rgba(221, 107, 32, 0.4)",
    icon: Layers,
    title: "Vaviyen Custom ERP",
    subtitle: "Kuruma Özel, Sahada Yaşayan ERP",
    description:
      "Kurumunuzun organik büyümesini kısıtlamayan, modüler, esnek ve entegre özel ERP sistemleri. Sahada yaşayan, değişen iş akışlarınıza adapte olan yazılım mimarisi.",
    features: [
      "Sıfırdan modüler mimari tasarım",
      "Mevcut sistemlerle API entegrasyonu",
      "Tüm Vaviyen modülleriyle native entegrasyon",
      "Canlı süreç izleme dashboard'ları",
      "Rol bazlı yetki yönetimi",
      "7/24 teknik destek & bakım",
    ],
    forWhom: "Her Ölçekte Sanayi",
    metricLabel: "Adaptasyon Süresi",
    metricValue: "×3",
    metricUnit: "Daha Hızlı",
    infoIcon: Database,
  },
];

function SolutionCard({
  solution,
  index,
  inView,
}: {
  solution: (typeof solutions)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = solution.icon;
  const MetricIcon = solution.infoIcon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group rounded-2xl overflow-hidden transition-all duration-500 cursor-default"
      style={{
        background: "linear-gradient(135deg, #1E2533 0%, #1A202C 100%)",
        border: `1px solid ${hovered ? solution.borderHover : "rgba(255,255,255,0.06)"}`,
        boxShadow: hovered
          ? `0 24px 60px ${solution.accentGlow}, 0 0 0 1px ${solution.borderHover}`
          : "none",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
      }}
    >
      {/* Accent line top */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${solution.accentColor}, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[60px] transition-opacity duration-500 pointer-events-none"
        style={{
          background: solution.accentColor,
          opacity: hovered ? 0.05 : 0,
        }}
      />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{
                background: solution.tagBg,
                border: `1px solid ${solution.accentColor}30`,
              }}
            >
              <Icon className="w-6 h-6" style={{ color: solution.accentColor }} />
            </div>
            <div>
              <span
                className="inline-block text-xs font-bold tracking-wider uppercase px-2.5 py-1 rounded-md mb-1"
                style={{ background: solution.tagBg, color: solution.accentColor }}
              >
                {solution.tag}
              </span>
              <p className="text-[#8892A4] text-xs font-medium">{solution.forWhom}</p>
            </div>
          </div>

          {/* Metric */}
          <div className="text-right">
            <div className="flex items-center gap-1 justify-end mb-0.5">
              <MetricIcon className="w-3 h-3 text-[#8892A4]" />
              <span className="text-[#8892A4] text-xs">{solution.metricLabel}</span>
            </div>
            <div className="text-xl font-bold" style={{ color: solution.accentColor }}>
              {solution.metricValue}
            </div>
            <div className="text-[#8892A4] text-xs">{solution.metricUnit}</div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-white font-bold text-xl mb-1.5">{solution.title}</h3>
        <p className="text-[#8892A4] text-sm mb-4">{solution.subtitle}</p>
        <p className="text-[#6B7280] text-sm leading-relaxed mb-6">{solution.description}</p>

        {/* Features */}
        <ul className="space-y-2.5 mb-7">
          {solution.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 mt-0.5 flex-shrink-0"
                style={{ color: solution.accentColor }}
              />
              <span className="text-[#8892A4] text-sm">{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#iletisim"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group/btn flex items-center justify-between w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300"
          style={{
            background: hovered ? solution.tagBg : "rgba(255,255,255,0.03)",
            border: `1px solid ${hovered ? solution.accentColor + "40" : "rgba(255,255,255,0.06)"}`,
            color: hovered ? solution.accentColor : "#8892A4",
          }}
        >
          <span>Bu çözümü incele</span>
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.article>
  );
}

export default function SolutionsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="cozumler" ref={ref} className="relative py-28 bg-[#0F1115]">
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: "rgba(49, 130, 206, 0.04)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#1E2533] border border-white/[0.06] rounded-full px-4 py-1.5 mb-6">
            <Zap className="w-3.5 h-3.5 text-[#3182CE]" />
            <span className="text-[#3182CE] text-xs font-semibold tracking-wider uppercase">
              Ürün Portföyümüz
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Sektöre Özel,{" "}
            <span className="gradient-text">Uçtan Uca Çözümler</span>
          </h2>
          <p className="text-[#8892A4] text-lg max-w-2xl mx-auto leading-relaxed">
            Her modül, gerçek saha deneyimiyle şekillendirilmiştir. Donanımdan yazılıma,
            kurulumdan bakıma tek elden çözüm.
          </p>
        </motion.div>

        {/* Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution, i) => (
            <SolutionCard key={solution.id} solution={solution} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-[#8892A4] text-sm mb-4">
            İhtiyacınız standart çözümlerimizin dışında mı?
          </p>
          <a
            href="#iletisim"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-[#00B5D8] hover:text-white font-semibold text-sm border border-[#00B5D8]/30 hover:border-[#00B5D8] hover:bg-[#00B5D8]/10 px-6 py-3 rounded-lg transition-all duration-300"
          >
            <Shield className="w-4 h-4" />
            Özel Çözüm Talep Edin
          </a>
        </motion.div>
      </div>
    </section>
  );
}
