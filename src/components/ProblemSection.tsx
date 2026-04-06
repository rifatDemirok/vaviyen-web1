"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Cpu, TrendingDown, CheckCircle2, ArrowRight } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    iconColor: "#DD6B20",
    bgColor: "rgba(221, 107, 32, 0.08)",
    borderColor: "rgba(221, 107, 32, 0.2)",
    title: "Sürecinize Uymayan Yazılımlar",
    description:
      "Piyasadaki hazır WMS ve ERP çözümleri ortalama bir fabrika için tasarlanmıştır. Otomotiv yedek parça, geri dönüşüm veya ağır sanayinin çok boyutlu süreçlerini kapsayamaz. Sonuç: Paralel Excel takibi, veri adaletçiliği kaybı ve denetim riski.",
  },
  {
    icon: Cpu,
    iconColor: "#3182CE",
    bgColor: "rgba(49, 130, 206, 0.08)",
    borderColor: "rgba(49, 130, 206, 0.2)",
    title: "Eksik Donanım Entegrasyonu",
    description:
      "Yazılım kurulur, ancak sensörler konuşmaz, RFID okuyucular entegre değildir, barkod sistemleri ayrı çalışır. Yazılımın değerinin %60'ı donanım köprüsünde kaybolur. Çoğu firma bu boşluğu kapatamaz.",
  },
  {
    icon: TrendingDown,
    iconColor: "#10B981",
    bgColor: "rgba(16, 185, 129, 0.08)",
    borderColor: "rgba(16, 185, 129, 0.2)",
    title: "Gizli Maliyetler",
    description:
      "Lisans bedeli görünür; ama yıllık bakım, özelleştirme kısıtları, denetim için manuel hazırlık ve üretim duruşları görünmez. ISCC veya IATF denetimlerinde yetersiz kalmanın maliyeti rakam açıklanamaz seviyelere ulaşabilir.",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function ProblemSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="yaklasim"
      ref={ref}
      className="relative py-28 bg-[#0F1115] overflow-hidden"
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#1E2533] border border-white/[0.06] rounded-full px-4 py-1.5 mb-6">
            <span className="text-[#DD6B20] text-xs font-semibold tracking-wider uppercase">
              Neden Vaviyen?
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Sektör Gerçeklerini{" "}
            <span className="gradient-text-orange">Biliyoruz</span>
          </h2>
          <p className="text-[#8892A4] text-lg max-w-2xl mx-auto leading-relaxed">
            20.000&apos;den fazla noktalı kurulum deneyimimizle, fabrikanızın nerede sıkıştığını
            tanı koymadan önce zaten biliyoruz.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                custom={i}
                variants={fadeIn}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="card-premium rounded-2xl p-7"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: p.bgColor, border: `1px solid ${p.borderColor}` }}
                >
                  <Icon className="w-6 h-6" style={{ color: p.iconColor }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{p.title}</h3>
                <p className="text-[#8892A4] text-sm leading-relaxed">{p.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Solution Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative overflow-hidden rounded-2xl"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1A202C] via-[#1E2533] to-[#1A202C]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3182CE]/5 via-transparent to-[#10B981]/5" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3182CE]/40 to-transparent" />

          <div className="relative z-10 p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00B5D8]/20 to-[#3182CE]/20 border border-[#3182CE]/20 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-[#00B5D8]" />
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-white font-bold text-xl lg:text-2xl mb-3 leading-snug">
                  Yaklaşımımız: Kodu yazmadan önce sahaya ineriz.
                </h3>
                <p className="text-[#8892A4] text-base leading-relaxed">
                  Elektrik mühendislerimiz ve teknisyenlerimizle{" "}
                  <span className="text-[#C1C8D4] font-medium">kablolamadan sensör kurulumuna</span>,
                  ağ altyapısından SCADA entegrasyonuna kadar fabrikanızı dijitalleşmeye
                  fiziksel olarak hazırlarız. Ardından sahaya inen mühendislerin analizlerine dayanan,
                  gerçekten size özel yazılımı kurarız.{" "}
                  <span className="text-[#10B981] font-semibold">
                    Teslim sonrası sürpriz çıkmaz.
                  </span>
                </p>
              </div>

              <div className="flex-shrink-0">
                <a
                  href="#iletisim"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex items-center gap-2 text-[#00B5D8] hover:text-white font-semibold text-sm border border-[#00B5D8]/30 hover:border-[#00B5D8] hover:bg-[#00B5D8]/10 px-5 py-3 rounded-lg transition-all duration-300"
                >
                  Analiz Talep Et
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
