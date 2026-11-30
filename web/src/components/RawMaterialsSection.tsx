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
    <section id="raw-materials" className="py-10 sm:py-16 bg-slate-50/70 border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Bilingual Punch */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-green-50 text-[#027318] border-2 border-green-200 shadow-2xs">
            <Leaf className="w-3.5 h-3.5 text-[#027318]" />
            <span>ONE FLAME Eco Sourcing • किसान हितैषी एवं पर्यावरण अनुकूल</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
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
                className="p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200 flex flex-col justify-between space-y-4 shadow-2xs hover:border-[#027318] hover:shadow-md transition-all group relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-green-50 text-[#027318] border-2 border-green-200 flex items-center justify-center shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {mat.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#027318] transition">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-[#027318] font-bold mt-0.5">{mat.nameHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{mat.description}</p>
                </div>

                <div className="pt-3 border-t-2 border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Thermal Output:</span>
                  <span className="font-mono font-bold text-[#027318] bg-green-50 px-2 py-0.5 rounded border border-green-200">
                    {mat.calorificContribution}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete 12 Raw Materials Grid (Light Mode) */}
        <div className="p-5 sm:p-8 rounded-3xl bg-white border-2 border-slate-200 text-slate-900 shadow-sm relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-green-50 border-2 border-green-200 text-[#027318] flex items-center justify-center font-bold">
                <Trees className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-black text-slate-950 uppercase tracking-wider">
                  12 Natural Organic Raw Materials in Company Specifications
                </h4>
                <p className="text-xs text-slate-600">One Flame कंपनी ब्रोशर के अनुसार प्रमाणित जैविक एवं कृषि सामग्री सूची</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-[#027318] bg-green-50 px-3 py-1 rounded-full border-2 border-green-200">
              Zero Stubble Burning
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
            {allBrochureMaterials.map((item, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-slate-50 border-2 border-slate-200 flex flex-col justify-between space-y-1.5 shadow-2xs hover:border-[#027318] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{item.en}</span>
                  <Check className="w-3.5 h-3.5 text-[#027318] shrink-0" />
                </div>
                <div className="text-[11px] text-[#027318] font-bold">{item.hi}</div>
                <div className="text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-200">
                  {item.tag}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t-2 border-slate-100 text-xs text-slate-700 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#027318] shrink-0" />
              <span>Direct farmer empowerment: Providing secondary income to local farmers across Gorakhpur division.</span>
            </span>
            <span className="text-[#027318] font-bold shrink-0 bg-green-50 px-3 py-1 rounded-lg border border-green-200">
              100% Carbon Neutral Fuel
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}