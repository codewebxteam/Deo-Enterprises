import React from "react";
import { Leaf, Sprout, Trees, Wheat, Nut, Axe, Check, ShieldCheck, Flame, Sparkles } from "lucide-react";
import { RAW_MATERIALS } from "@/lib/data";

export default function RawMaterialsSection() {
  const iconMap: Record<string, any> = {
    Wheat: Wheat,
    Sprout: Sprout,
    Nut: Nut,
    Trees: Trees,
    Clover: Sprout,
    Axe: Axe,
  };

  const allBrochureMaterials = [
    { en: "Straw / Parali", hi: "पराली", tag: "Agri Residue" },
    { en: "Rice Husk", hi: "धान की भूसी", tag: "High Silica Heat" },
    { en: "Peanut Shells", hi: "मूंगफली के छिलके", tag: "High Oil Content" },
    { en: "Sawdust", hi: "लकड़ी का बुरादा", tag: "Dense Compression" },
    { en: "Wood Shavings", hi: "छिलन", tag: "Fast Ignition" },
    { en: "Waste Wood", hi: "वेस्ट वुड", tag: "Heavy Calorie" },
    { en: "Tree Branches", hi: "टहनियाँ", tag: "Forest Biomass" },
    { en: "Agricultural Stalk", hi: "डंठल", tag: "Farm Harvest" },
    { en: "Agricultural Bales", hi: "घास के गट्ठे", tag: "Compressed Stalk" },
    { en: "Dry Grass", hi: "सूखी घास", tag: "Natural Fibers" },
    { en: "Sugarcane Bagasse", hi: "गन्ने की खोई", tag: "Sugar Mill Residue" },
    { en: "Forestry Residue", hi: "वानिकी अवशेष", tag: "Organic Waste" }
  ];

  return (
    <section id="raw-materials" className="py-10 sm:py-14 bg-[#f8fafc] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            <span>ONE FLAME Eco Sourcing • किसान हितैषी एवं पर्यावरण अनुकूल</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Raw Materials: From Farm Waste to Powerful Clean Energy
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            पराली, धान की भूसी और कृषि अवशेषों से निर्मित 100% प्रदूषण-मुक्त, उच्च कैलोरी बायोमास पेलेट्स।
          </p>
        </div>

        {/* 6 Highlighted Raw Materials Cards with Permanent 2px Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8 sm:mb-10">
          {RAW_MATERIALS.map((mat, idx) => {
            const Icon = iconMap[mat.iconName] || Leaf;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 flex flex-col justify-between space-y-4 shadow-sm hover:border-emerald-500 transition-colors group relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 border-2 border-emerald-200 flex items-center justify-center shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#0c1427] text-emerald-400 border border-slate-800">
                      {mat.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-emerald-700 font-bold mt-0.5">{mat.nameHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{mat.description}</p>
                </div>

                <div className="pt-3 border-t-2 border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Thermal Output:</span>
                  <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {mat.calorificContribution}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete 12 Raw Materials Grid from Company Specifications */}
        <div className="p-5 sm:p-8 rounded-3xl bg-[#0c1427] border-2 border-slate-800 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-green-600 text-white flex items-center justify-center font-bold">
                <Trees className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                  12 Natural Organic Raw Materials in Company Specifications
                </h4>
                <p className="text-xs text-slate-400">One Flame कंपनी ब्रोशर के अनुसार प्रमाणित जैविक एवं कृषि सामग्री सूची</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 bg-[#080d1a] px-3 py-1 rounded-full border border-slate-800">
              Zero Stubble Burning
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs text-slate-200">
            {allBrochureMaterials.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#080d1a] border-2 border-slate-800 flex flex-col justify-between space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{item.en}</span>
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
                <div className="text-[11px] text-emerald-400 font-medium">{item.hi}</div>
                <div className="text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-800/60">
                  {item.tag}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Direct farmer empowerment: Providing secondary income to local farmers across Gorakhpur division.</span>
            </span>
            <span className="text-emerald-400 font-bold shrink-0 bg-[#080d1a] px-3 py-1 rounded-lg border border-slate-800">
              100% Carbon Neutral Fuel
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
