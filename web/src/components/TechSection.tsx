import React from "react";
import { Cpu, Thermometer, Wind, ShieldCheck, Flame, RotateCw, Gauge, Zap, CheckCircle2, ArrowRight } from "lucide-react";

export default function TechSection() {
  const techFeatures = [
    {
      icon: RotateCw,
      title: "Automatic Auger Screw Feeder",
      titleHindi: "ऑटोमैटिक ऑगर फीडिंग सिस्टम",
      tag: "5–50 kg/hr Feed Rate",
      desc: "Micro-stepper motorized heavy spiral auger delivers 6–10 mm pellets seamlessly into the combustion cup at an exact calibrated feed rate without human labor.",
      highlight: "Continuous No-Clog Delivery"
    },
    {
      icon: Thermometer,
      title: "Precision Temperature Sensor",
      titleHindi: "डिजिटल थर्मोकपल टेम्परेचर सेंसर",
      tag: "0°C – 800°C Thermal Sensing",
      desc: "Continuous digital monitoring of frying oil, oven heat, or steam chamber. Feeder automatically modulates to maintain exact temperature without burning product.",
      highlight: "Zero Product Burning / Oil Overheating"
    },
    {
      icon: Wind,
      title: "Forced Secondary Draft Fan",
      titleHindi: "डबल एयर इंजेक्शन कम्बशन चैंबर",
      tag: "High-Pressure Turbo Blower",
      desc: "High-pressure centrifugal turbo fan injects pre-heated oxygen directly into the core flame zone, gasifying biomass completely for smokeless blue-tipped flame.",
      highlight: "100% Smokeless Combustion"
    },
    {
      icon: ShieldCheck,
      title: "Overheat Thermal Safety Cutoff",
      titleHindi: "ऑटोमैटिक थर्मल सेफ्टी प्रोटेक्शन",
      tag: "Dual Back-Fire Barrier",
      desc: "Integrated reverse-flame barrier, thermal sensor, and automatic electrical overload shutoff ensure completely safe and certified industrial cooking operations.",
      highlight: "Certified Factory Safe"
    }
  ];

  const cycleSteps = [
    {
      step: "01",
      title: "Fuel Hopper Loading",
      titleHindi: "ईंधन हॉपर लोडिंग",
      desc: "High-density 6–10 mm biomass pellets loaded into top reservoir (25–100 kg capacity).",
      metric: "Top Easy-Fill Lid"
    },
    {
      step: "02",
      title: "Metered Auger Feeding",
      titleHindi: "सटीक ऑगर फीडिंग",
      desc: "Heavy-duty spiral auger pushes exact calibrated pellets demanded by temperature sensor.",
      metric: "Micro-Stepped Motor"
    },
    {
      step: "03",
      title: "Secondary Air Gasification",
      titleHindi: "ऑक्सीजन गैसीकरण",
      desc: "Turbo forced draft blower mixes oxygen at high velocity for complete, residue-free burn.",
      metric: "High Velocity Draft"
    },
    {
      step: "04",
      title: "Clean High-Flame Heat",
      titleHindi: "धुआं-रहित तीव्र आंच",
      desc: "Stable, uniform thermal flame up to 2 Lakh Kcal for rapid frying, boiling, or baking.",
      metric: "20k – 200k Kcal Output"
    }
  ];

  return (
    <section id="technology" className="py-10 sm:py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#ea580c] border border-orange-200">
            <Flame className="w-3.5 h-3.5 text-[#ff5500]" />
            <span>ONE FLAME Engineering • ऑटोमैटिक आधुनिक तकनीक</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            How ONE FLAME Burner Technology Works
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            कंप्यूटराइज्ड ऑटो-फीडिंग और डुअल एयर ब्लोअर से पाएं एकसमान तेज आंच, बिना किसी धुएं और बिना किसी झंझट के।
          </p>
        </div>

        {/* 4 Feature Cards with Permanent 2px Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {techFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#f8fafc] border-2 border-slate-200 flex flex-col justify-between group shadow-sm hover:border-[#ff5500] transition-colors relative overflow-hidden"
              >
                {/* Subtle top indicator bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-slate-200 group-hover:bg-[#ff5500] transition-colors" />

                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#0c1427] text-[#ff5500] border-2 border-slate-800 flex items-center justify-center font-bold shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-[#ff5500] mt-0.5">{item.titleHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t-2 border-slate-200/80 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{item.highlight}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closed-Loop Combustion Cycle Roadmap Visual */}
        <div className="mt-10 sm:mt-12 p-5 sm:p-8 rounded-3xl bg-[#0c1427] border-2 border-slate-800 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#ff5500]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 sm:mb-8 pb-4 border-b border-slate-800">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#ff5500] block mb-0.5">
                Thermal Engineering Cycle
              </span>
              <h4 className="text-base sm:text-xl font-black text-white">
                4-Stage Closed-Loop Combustion Roadmap
              </h4>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-950/80 text-orange-300 border border-orange-700/50 shrink-0">
              ⚡ 220V Single / 415V 3-Phase Compatible
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {cycleSteps.map((st, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[#080d1a] border-2 border-slate-800 relative space-y-2.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-7 h-7 rounded-lg bg-gradient-to-r from-[#ff5500] to-[#ea580c] text-white font-mono font-black text-xs flex items-center justify-center shadow-xs">
                      {st.step}
                    </span>
                    <span className="text-[10px] font-mono text-amber-300 font-semibold bg-[#050812] px-2 py-0.5 rounded border border-slate-800">
                      {st.metric}
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-white leading-snug">{st.title}</h5>
                  <p className="text-[11px] font-bold text-[#ff5500] -mt-1">{st.titleHindi}</p>
                  <p className="text-xs text-slate-300 leading-relaxed pt-1">{st.desc}</p>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center gap-1.5 text-[10px] text-slate-400">
                  <Flame className="w-3 h-3 text-[#ff5500]" />
                  <span>Automated & Tested</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
