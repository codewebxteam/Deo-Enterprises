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
    <section id="raw-materials" className="py-16 sm:py-24 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-b-2 border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Generous Breathing Room */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white clay-pill shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-[#027318]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#027318]">ONE FLAME Eco Sourcing • किसान हितैषी एवं पर्यावरण अनुकूल</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-950 tracking-tight leading-tight">
            Raw Materials: From Farm Waste to Powerful Clean Energy
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            पराली, धान की भूसी और कृषि अवशेषों से निर्मित 100% प्रदूषण-मुक्त, उच्च कैलोरी बायोमास पेलेट्स।
          </p>
        </div>

        {/* 6 Highlighted Raw Materials Cards in 3D Clay */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 sm:mb-16">
          {RAW_MATERIALS.map((mat, idx) => {
            const Icon = iconMap[mat.iconName] || Leaf;
            return (
              <div
                key={idx}
                className="clay-card clay-card-hover p-6 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 text-[#027318] border border-green-200 flex items-center justify-center shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="clay-pill text-[10px] font-mono font-bold px-3 py-1 bg-slate-100 text-slate-700">
                      {mat.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#027318] transition">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-[#027318] font-bold mt-0.5">{mat.nameHindi}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{mat.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Thermal Output:</span>
                  <span className="clay-pill font-mono font-bold text-[#027318] bg-green-50 px-3 py-1">
                    {mat.calorificContribution}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete 12 Raw Materials Grid in Claymorphic Card */}
        <div className="clay-card p-6 sm:p-10 relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-200 text-[#027318] flex items-center justify-center font-bold shadow-2xs">
                <Trees className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-black text-slate-950 uppercase tracking-wider">
                  12 Natural Organic Raw Materials in Company Specifications
                </h4>
                <p className="text-xs text-slate-500">One Flame कंपनी ब्रोशर के अनुसार प्रमाणित जैविक एवं कृषि सामग्री सूची</p>
              </div>
            </div>
            <span className="clay-pill text-xs font-mono font-bold text-[#027318] bg-green-50 px-4 py-1.5 border border-green-200">
              Zero Stubble Burning
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-xs">
            {allBrochureMaterials.map((item, i) => (
              <div
                key={i}
                className="clay-inset p-4 flex flex-col justify-between space-y-2 hover:translate-y-[-2px] transition-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{item.en}</span>
                  <Check className="w-4 h-4 text-[#027318] shrink-0" />
                </div>
                <div className="text-xs text-[#027318] font-bold">{item.hi}</div>
                <div className="text-[10px] text-slate-500 font-mono pt-1.5 border-t border-slate-200/80">
                  {item.tag}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 text-xs text-slate-700 flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#027318] shrink-0" />
              <span>Direct farmer empowerment: Providing secondary income to local farmers across Gorakhpur division.</span>
            </span>
            <span className="clay-pill text-[#027318] font-black shrink-0 bg-green-50 px-3.5 py-1">
              100% Carbon Neutral Fuel
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}