import React from "react";
import { Cpu, Thermometer, Wind, ShieldCheck, Flame, RotateCw, Gauge, Zap } from "lucide-react";

export default function TechSection() {
  const techFeatures = [
    {
      icon: RotateCw,
      title: "Automatic Auger Screw Feeder",
      titleHindi: "ऑटोमैटिक ऑगर फीडिंग सिस्टम",
      desc: "Micro-stepper motorized spiral auger transports 6–10 mm pellets seamlessly into the combustion cup at an exact calibrated feed rate (5–50 kg/hr). No manual coal shoveling needed."
    },
    {
      icon: Thermometer,
      title: "Precision Temperature Sensor",
      titleHindi: "डिजिटल टेम्परेचर थर्मोकपल सेंसर",
      desc: "Continuous monitoring of frying oil, oven heat, or water boiling chamber. When target temperature is reached, the feeder automatically slows or modulates to prevent overheating."
    },
    {
      icon: Wind,
      title: "Forced Secondary Draft Combustion",
      titleHindi: "डबल एयर इंजेक्शन कम्बशन चैंबर",
      desc: "High-pressure centrifugal fan injects pre-heated oxygen directly into the core flame zone. Gasifies organic biomass completely, ensuring smokeless, soot-free intense blue-tipped flame."
    },
    {
      icon: ShieldCheck,
      title: "Overheat Thermal Safety Cutoff",
      titleHindi: "ऑटोमैटिक थर्मल सेफ्टी प्रोटेक्शन",
      desc: "Integrated back-fire protection and thermal overload protection protect internal circuitry, preventing any reverse flame propagation into the storage hopper."
    }
  ];

  return (
    <section id="technology" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            State-Of-The-Art Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            How DEO Biomass Burner Technology Works
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Replacing primitive coal bhattis with computerized micro-controlled clean biomass combustion.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#74bf1a] transition-all duration-300 flex flex-col justify-between group shadow-2xs hover:shadow-xl"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0a1128] text-[#74bf1a] flex items-center justify-center font-bold group-hover:scale-110 transition-transform shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#5c9914]">{item.titleHindi}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500 font-mono font-semibold">
                  <Zap className="w-3.5 h-3.5 text-[#74bf1a]" />
                  <span>220V / 415V Standard Power</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Workflow Steps */}
        <div className="mt-14 p-8 rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white shadow-xl">
          <div className="text-center mb-8">
            <h4 className="text-lg font-bold text-white">Combustion Cycle: From Hopper to Clean High-Heat</h4>
            <p className="text-xs text-slate-400">Continuous closed-loop process delivering stable uniform thermal output</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#0f1c3f] border border-[#1e2f5b] relative">
              <span className="text-xs font-mono text-[#74bf1a] font-bold block mb-1">STAGE 1</span>
              <h5 className="text-sm font-bold text-white mb-1">Fuel Hopper Loading</h5>
              <p className="text-xs text-slate-300">High-density 6-10 mm pellets loaded into top reservoir hopper.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0f1c3f] border border-[#1e2f5b] relative">
              <span className="text-xs font-mono text-[#74bf1a] font-bold block mb-1">STAGE 2</span>
              <h5 className="text-sm font-bold text-white mb-1">Metered Auger Feeding</h5>
              <p className="text-xs text-slate-300">Screw feeder pushes exact quantity requested by temperature sensor.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0f1c3f] border border-[#1e2f5b] relative">
              <span className="text-xs font-mono text-[#74bf1a] font-bold block mb-1">STAGE 3</span>
              <h5 className="text-sm font-bold text-white mb-1">Secondary Air Gasification</h5>
              <p className="text-xs text-slate-300">Blower feeds oxygen at multiple angles for complete smoke-free burn.</p>
            </div>

            <div className="p-4 rounded-xl bg-[#0f1c3f] border border-[#1e2f5b] relative">
              <span className="text-xs font-mono text-[#74bf1a] font-bold block mb-1">STAGE 4</span>
              <h5 className="text-sm font-bold text-white mb-1">Instant Flame Regulation</h5>
              <p className="text-xs text-slate-300">Immediate heat response to frying, boiling, or baking demands.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
