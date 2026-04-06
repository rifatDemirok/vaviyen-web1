"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { TrendingUp, Award, Factory, Globe2, CheckCircle2 } from "lucide-react";

function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  inView,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  inView: boolean;
}) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const display = useTransform(spring, (v) => {
    if (v >= 1000) return `${Math.round(v).toLocaleString("tr-TR")}`;
    if (Number.isInteger(value)) return Math.round(v).toString();
    return v.toFixed(0);
  });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  return (
    <span className="tabular-nums">
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

const metrics = [
  {
    icon: CheckCircle2,
    iconColor: "#10B981",
    value: 100,
    suffix: "%",
    label: "İzlenebilirlik",
    sublabel: "Sensörden rapora uçtan uca",
  },
  {
    icon: TrendingUp,
    iconColor: "#DD6B20",
    value: 80,
    prefix: "-",
    suffix: "%",
    label: "Denetim Hazırlık Süresi",
    sublabel: "ISCC & IATF denetimlerinde",
  },
  {
    icon: Award,
    iconColor: "#3182CE",
    value: 0,
    label: "Stok Hata Payı",
    sublabel: "Lot/Batch bazlı WMS sistemiyle",
    customValue: "Sıfır",
  },
  {
    icon: Factory,
    iconColor: "#00B5D8",
    value: 20,
    suffix: "+",
    label: "Aktif Kurulum",
    sublabel: "Farklı sanayi tesisinde",
  },
  {
    icon: Globe2,
    iconColor: "#10B981",
    value: 3,
    label: "Ülke Pazarı",
    sublabel: "Türkiye, AB & Körfez",
    customValue: "TR · EU · GCC",
  },
];

const caseStudies = [
  {
    company: "Ahlat Enerji",
    tag: "ISCC EU & Plus",
    tagColor: "#10B981",
    tagBg: "rgba(16, 185, 129, 0.1)",
    result:
      "Kütle denge sistemi kurulumu sonrası ilk denetimde ISCC EU ve ISCC Plus sertifikasyonları başarıyla alındı. Denetim hazırlık süresi %80 azaldı.",
    metrics: ["ISCC EU Onaylı", "ISCC Plus Onaylı", "İlk Denetim Başarısı"],
  },
  {
    company: "Otomotiv Yedek Parça Üreticisi",
    tag: "IATF 16949 WMS",
    tagColor: "#3182CE",
    tagBg: "rgba(49, 130, 206, 0.1)",
    result:
      "IATF 16949 denetimine hazırlık süreci sıfır bulgu ile tamamlandı. Lot bazlı izlenebilirlik sayesinde müşteri geri dönüşlerinde kök sebep analizi saatler yerine dakikalar alıyor.",
    metrics: ["Sıfır Denetim Bulgusu", "Lot İzlenebilirlik", "Müşteri Entegrasyonu"],
  },
];

export default function MetricsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="metrikler" ref={ref} className="relative py-28 overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1115] via-[#111519] to-[#0F1115]" />
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-30"
        style={{ background: "linear-gradient(135deg, #3182CE, #10B981)" }}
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
            <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="text-[#10B981] text-xs font-semibold tracking-wider uppercase">
              Kanıtlanmış Sonuçlar
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Rakamlar{" "}
            <span className="gradient-text">Konuşuyor</span>
          </h2>
          <p className="text-[#8892A4] text-lg max-w-2xl mx-auto">
            Her metrik, gerçek saha kurulumlarından elde edilmiştir.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-20">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl p-5 text-center group hover:-translate-y-1 transition-transform duration-300"
                style={{
                  background: "linear-gradient(135deg, #1E2533 0%, #1A202C 100%)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: `${m.iconColor}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: m.iconColor }} />
                </div>

                <div
                  className="text-2xl lg:text-3xl font-extrabold mb-1 leading-none"
                  style={{ color: m.iconColor }}
                >
                  {m.customValue ? (
                    <span className="text-xl lg:text-2xl">{m.customValue}</span>
                  ) : (
                    <AnimatedCounter
                      value={m.value}
                      suffix={m.suffix}
                      prefix={m.prefix}
                      inView={inView}
                    />
                  )}
                </div>

                <div className="text-white text-xs font-semibold mb-1">{m.label}</div>
                <div className="text-[#8892A4] text-[11px] leading-tight">{m.sublabel}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Case Studies */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-white font-bold text-2xl text-center mb-8">
            Referans Vaka Analizleri
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.company}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.5 + i * 0.15 }}
                className="rounded-2xl p-7 relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #1E2533 0%, #1A202C 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {/* Accent top */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${cs.tagColor}, transparent)`,
                  }}
                />

                <div className="flex items-start gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: cs.tagBg }}
                  >
                    <Award className="w-5 h-5" style={{ color: cs.tagColor }} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{cs.company}</h4>
                    <span
                      className="inline-block text-xs font-semibold px-2 py-0.5 rounded"
                      style={{ background: cs.tagBg, color: cs.tagColor }}
                    >
                      {cs.tag}
                    </span>
                  </div>
                </div>

                <p className="text-[#8892A4] text-sm leading-relaxed mb-5">{cs.result}</p>

                <div className="flex flex-wrap gap-2">
                  {cs.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg"
                      style={{
                        background: `${cs.tagColor}10`,
                        color: cs.tagColor,
                        border: `1px solid ${cs.tagColor}20`,
                      }}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {metric}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
