import React from "react";
import { Leaf, Sprout, Trees, Wheat, Nut, Axe, Check } from "lucide-react";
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
    "Straw / Parali (पराली)",
    "Rice Husk (धान की भूसी)",
    "Peanut Shells (मूंगफली के छिलके)",
    "Sawdust (लकड़ी का बुरादा)",
    "Wood Shavings (छिलन)",
    "Waste Wood (वेस्ट वुड)",
    "Tree Branches (टहनियाँ)",
    "Agricultural Stalk (डंठल)",
    "Agricultural Bales (घास के गट्ठे)",
    "Dry Grass (सूखी घास)",
    "Sugarcane Bagasse (गन्ने की खोई)",
    "Forestry Residue (वानिकी अवशेष)"
  ];

  return (
    <section id="raw-materials" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#ecf8d9] text-[#5c9914] border border-[#74bf1a]/30">
            100% Sustainable Sourcing
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Raw Materials: From Farm Waste to Clean Energy
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Deo Enterprise Brochure lists 12 natural organic agricultural and forestry residues processed into high-caloric solid fuel.
          </p>
        </div>

        {/* 6 Highlighted Raw Materials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {RAW_MATERIALS.map((mat, idx) => {
            const Icon = iconMap[mat.iconName] || Leaf;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#74bf1a] hover:bg-white transition-all duration-300 space-y-4 group shadow-2xs hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#ecf8d9] text-[#5c9914] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#0a1128] text-[#74bf1a]">
                    {mat.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#5c9914] transition">
                    {mat.name}
                  </h3>
                  <p className="text-xs text-[#5c9914] font-bold">{mat.nameHindi}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{mat.description}</p>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Heating Value:</span>
                  <span className="font-bold text-[#5c9914]">{mat.calorificContribution}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete 12 Raw Materials Checklist from Brochure */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0a1128] border-2 border-[#1e2f5b] text-white shadow-xl">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <Trees className="w-4 h-4 text-[#74bf1a]" />
            <span>Complete 12 Raw Materials Listed in Company Specifications</span>
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs text-slate-200">
            {allBrochureMaterials.map((item, i) => (
              <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0f1c3f] border border-[#1e2f5b]">
                <Check className="w-3.5 h-3.5 text-[#74bf1a] shrink-0" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[#1e2f5b] text-xs text-slate-400 flex flex-wrap justify-between items-center gap-2">
            <span>Supporting rural farmer income & curbing harmful stubble burning in Eastern UP.</span>
            <span className="text-[#74bf1a] font-bold">100% Carbon Neutral Fuel</span>
          </div>
        </div>

      </div>
    </section>
  );
}
