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
    <section id="technology" className="py-16 sm:py-24 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Generous Breathing Room */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white clay-pill shadow-xs">
            <Flame className="w-3.5 h-3.5 text-[#f03e00]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#f03e00]">ONE FLAME Engineering • ऑटोमैटिक आधुनिक तकनीक</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            How ONE FLAME Burner Technology Works
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            कंप्यूटराइज्ड ऑटो-फीडिंग और डुअल एयर ब्लोअर से पाएं एकसमान तेज आंच, बिना किसी धुएं और बिना किसी झंझट के।
          </p>
        </div>

        {/* 4 Feature Cards in Tactile Clay */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 sm:mb-16">
          {techFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="clay-card clay-card-hover p-6 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#f03e00] border border-orange-200 flex items-center justify-center font-bold shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="clay-pill text-[10px] font-mono font-bold px-2.5 py-0.5 bg-slate-100 text-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-[#f03e00] mt-0.5">{item.titleHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#027318]" />
                    <span>{item.highlight}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closed-Loop Combustion Cycle Roadmap Visual in Claymorphic Surface */}
        <div className="clay-card p-6 sm:p-10 relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#f03e00] block mb-1">
                Thermal Engineering Cycle
              </span>
              <h4 className="text-lg sm:text-2xl font-black text-slate-950">
                4-Stage Closed-Loop Combustion Roadmap
              </h4>
            </div>
            <span className="clay-pill px-4 py-1.5 text-xs font-black bg-green-50 text-[#027318] border border-green-200 shrink-0">
              ⚡ 220V Single / 415V 3-Phase Compatible
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {cycleSteps.map((st, i) => (
              <div
                key={i}
                className="clay-inset p-5 relative space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="clay-btn-orange w-8 h-8 font-mono font-black text-xs flex items-center justify-center shadow-xs">
                      {st.step}
                    </span>
                    <span className="clay-pill text-[10px] font-black text-[#027318] bg-white px-2 py-0.5">
                      {st.metric}
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-slate-900">{st.title}</h5>
                  <p className="text-[11px] font-bold text-[#f03e00]">{st.titleHindi}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}