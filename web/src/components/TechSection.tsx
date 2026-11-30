import React from "react";
import { Cpu, Thermometer, Wind, ShieldCheck, Flame, RotateCw, Gauge, Zap, CheckCircle2 } from "lucide-react";

export default function TechSection() {
  const techFeatures = [
    {
      icon: RotateCw,
      title: "Automatic Auger Feeder",
      titleHindi: "ऑटोमैटिक ऑगर सिस्टम",
      tag: "5–50 kg/hr",
      desc: "Micro-stepper motorized heavy auger delivers pellets at exact calibrated feed rate without manual labor.",
      highlight: "Continuous Delivery"
    },
    {
      icon: Thermometer,
      title: "Precision Temp Sensor",
      titleHindi: "डिजिटल थर्मोकपल सेंसर",
      tag: "0°C – 800°C",
      desc: "Digital temperature monitoring prevents overheating and keeps frying oil at exact required heat.",
      highlight: "Zero Product Burning"
    },
    {
      icon: Wind,
      title: "Secondary Draft Fan",
      titleHindi: "डुअल एयर इंजेक्शन",
      tag: "Turbo Blower",
      desc: "Turbo centrifugal fan injects pre-heated oxygen for 100% smokeless combustion and intense blue flame.",
      highlight: "Smokeless Burn"
    },
    {
      icon: ShieldCheck,
      title: "Thermal Safety Cutoff",
      titleHindi: "ऑटो सेफ्टी प्रोटेक्शन",
      tag: "Certified Safe",
      desc: "Reverse-flame barrier and automatic electrical overload shutoff ensure safe commercial operation.",
      highlight: "Factory Certified"
    }
  ];

  const cycleSteps = [
    {
      step: "01",
      title: "Hopper Loading",
      titleHindi: "हॉपर लोडिंग",
      desc: "Biomass pellets loaded into top reservoir (25–100 kg capacity).",
      metric: "Easy-Fill Lid"
    },
    {
      step: "02",
      title: "Auger Feeding",
      titleHindi: "सटीक फीडिंग",
      desc: "Heavy spiral auger feeds exact quantity demanded by sensor.",
      metric: "Micro-Stepped"
    },
    {
      step: "03",
      title: "Gasification",
      titleHindi: "ऑक्सीजन ब्लोअर",
      desc: "Turbo draft mixes oxygen at high velocity for complete burn.",
      metric: "High Velocity"
    },
    {
      step: "04",
      title: "High-Flame Heat",
      titleHindi: "तीव्र आंच",
      desc: "Uniform flame up to 2 Lakh Kcal for rapid frying and boiling.",
      metric: "20k–200k Kcal"
    }
  ];

  return (
    <section id="technology" className="py-8 sm:py-12 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Tight and Solid Colors */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-[11px] font-black uppercase tracking-wider text-[#f03e00]">Engineering & Automation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            How ONE FLAME <span className="text-[#f03e00]">Technology Works</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            कंप्यूटराइज्ड ऑटो-फीडिंग और डुअल एयर ब्लोअर से पाएं एकसमान तेज आंच।
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 sm:mb-8">
          {techFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="clay-card p-4 sm:p-5 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f03e00] flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="clay-pill text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-[#f03e00] mt-0.5">{item.titleHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#027318]" />
                    <span>{item.highlight}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closed-Loop Combustion Cycle Visual */}
        <div className="clay-card p-5 sm:p-8 relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#f03e00] block">
                Thermal Cycle
              </span>
              <h4 className="text-base sm:text-lg font-black text-slate-950">
                4-Stage Closed-Loop Combustion Process
              </h4>
            </div>
            <span className="clay-pill px-3 py-1 text-xs font-bold bg-green-50 text-[#027318] border border-green-200 shrink-0 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#027318]" />
              <span>220V Single / 415V 3-Phase Compatible</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {cycleSteps.map((st, i) => (
              <div
                key={i}
                className="clay-inset p-3.5 space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="clay-btn-orange w-7 h-7 font-mono font-black text-xs flex items-center justify-center">
                      {st.step}
                    </span>
                    <span className="clay-pill text-[10px] font-bold text-[#027318] bg-white px-2 py-0.5">
                      {st.metric}
                    </span>
                  </div>

                  <h5 className="text-xs sm:text-sm font-bold text-slate-900">{st.title}</h5>
                  <p className="text-[10px] font-bold text-[#f03e00]">{st.titleHindi}</p>
                  <p className="text-xs text-slate-600 mt-1">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}