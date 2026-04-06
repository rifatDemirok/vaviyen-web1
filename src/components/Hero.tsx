"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Zap, Globe } from "lucide-react";
import { useEffect, useRef } from "react";

function AnimatedNodes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const nodes: { x: number; y: number; vx: number; vy: number; r: number; color: string }[] = [];
    const colors = ["#3182CE", "#00B5D8", "#10B981", "#DD6B20"];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create nodes
    for (let i = 0; i < 55; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(49, 130, 206, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = node.color + "99";
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r * 2.5, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r * 2.5);
        gradient.addColorStop(0, node.color + "40");
        gradient.addColorStop(1, node.color + "00");
        ctx.fillStyle = gradient;
        ctx.fill();

        // Move
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      aria-hidden="true"
    />
  );
}

const badges = [
  { icon: Shield, label: "IATF 16949 Uyumlu", color: "#3182CE" },
  { icon: Globe, label: "ISCC EU & Plus", color: "#10B981" },
  { icon: Zap, label: "Gerçek Zamanlı RTLS", color: "#00B5D8" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0F1115]">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />

      {/* Animated node network */}
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatedNodes />
      </div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0F1115]/30 via-transparent to-[#0F1115]"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#3182CE]/6 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[#10B981]/4 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl">
          {/* Pre-badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 bg-[#1E2533] border border-[#3182CE]/20 rounded-full px-4 py-2 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <span className="text-[#8892A4] text-xs font-medium tracking-wider uppercase">
              Konya Merkezli · Küresel Standartlar
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight text-white mb-6"
          >
            Yazılım Satmıyoruz,{" "}
            <span className="gradient-text">
              Fabrikanızın DNA&apos;sını
            </span>{" "}
            Yeniden Yazıyoruz.
          </motion.h1>

          {/* H2 */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg lg:text-xl text-[#8892A4] leading-relaxed max-w-3xl mb-10"
          >
            Uyumsuz paket programları unutun. Süreçlerinizi mühendislerimizle analiz ediyor,
            donanım altyapısını kuruyor ve uçtan uca izlenebilirlik sağlayan{" "}
            <span className="text-[#C1C8D4] font-medium">terzi işi sistemler</span> inşa
            ediyoruz.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <a
              href="#iletisim"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex items-center gap-3 bg-gradient-to-r from-[#DD6B20] to-[#F6AD55] hover:from-[#C05621] hover:to-[#DD6B20] text-white font-bold text-base px-7 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-orange-900/25 hover:shadow-orange-700/35 hover:scale-105"
            >
              <span>Ücretsiz Verimlilik Analizi Talep Edin</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href="#cozumler"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#cozumler")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-3 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] hover:border-[#3182CE]/40 text-white font-semibold text-base px-7 py-4 rounded-xl transition-all duration-300"
            >
              <Play className="w-4 h-4 text-[#00B5D8]" />
              <span>Çözümlerimizi İncele</span>
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-[#1E2533]/80 border border-white/[0.07] rounded-lg px-3.5 py-2"
              >
                <Icon className="w-3.5 h-3.5" style={{ color }} />
                <span className="text-[#8892A4] text-xs font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0F1115] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
