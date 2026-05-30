import { useState } from 'react';
import { Quote, Award, Sparkles, Sliders, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  const [activeGearTab, setActiveGearTab] = useState<'bodies' | 'lenses' | 'studio'>('bodies');

  const gearList = {
    bodies: [
      { name: 'Leica M11 Rangefinder', spec: '60MP Full-Frame, BSI CMOS' },
      { name: 'Hasselblad X2D II 100C', spec: '100MP Medium Format, 5-Axis IBIS' },
      { name: 'Phase One XT System', spec: '150MP Rodenstock Optics' },
    ],
    lenses: [
      { name: 'Noctilux-M 50mm f/0.95 ASPH', spec: 'Exceptional background isolation, dreamlike bokeh' },
      { name: 'Summilux-M 35mm f/1.4 ASPH', spec: 'Versatile field-of-view, extreme edge sharpness' },
      { name: 'XCD 38mm f/2.5', spec: 'Hasselblad leaf-shutter synchronization up to 1/2000s' },
      { name: 'XCD 90mm f/2.5 V', spec: 'Compression, exceptional micro-contrast portraits' },
    ],
    studio: [
      { name: 'Profoto Pro-11 2400 Air', spec: 'Studio generator, ultra-fast 1/80,000s flash duration' },
      { name: 'Capture One Enterprise', spec: 'Tethered capture engine, customized ICC color profiles' },
      { name: 'Eizo ColorEdge CG319X', spec: '4K color-calibrated printing-proof workstation' },
    ],
  };

  const exhibitions = [
    { year: '2026', title: 'Solitude & Scale', institution: 'Leica Gallery, Zurich (Solo)' },
    { year: '2025', title: 'Brutalist Concrete Slabs', institution: 'Berlin Design Biennale (Group)' },
    { year: '2024', title: 'Morocco late-afternoon Glow', institution: 'Aura Fine Art, Marrakech (Solo)' },
    { year: '2023', title: 'The Modern Form', institution: 'Tate Modern, London (Group Exhibition)' },
  ];

  return (
    <section id="about" className="py-24 border-t border-white/5 relative bg-[#09090b]">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-200/3 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Photographers Picture Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 group">
              {/* Corner fine grids */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
                alt="Aurelia Sterling Profile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-95 group-hover:scale-[1.02] duration-700 transition-transform"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-amber-200/50">FOUNDER & LEAD PHOTOGRAPHER</span>
                <p className="font-serif text-xl text-white">Aurelia Sterling</p>
                <p className="font-mono text-[8px] text-zinc-500 tracking-widest">EST. LONDON, 2018</p>
              </div>
            </div>

            {/* Float Award Badge */}
            <div className="absolute -bottom-6 -right-4 bg-zinc-900 border border-white/10 p-4 rounded-xl flex items-center gap-3 shadow-xl max-w-xs select-none">
              <div className="w-10 h-10 rounded-full bg-amber-100/10 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-amber-200" />
              </div>
              <div>
                <span className="block font-serif text-[10px] text-amber-100 tracking-wider">Hasselblad Masters Nominee</span>
                <span className="text-[8px] text-zinc-500 font-mono uppercase tracking-wider block">Fine Art Division · 2025</span>
              </div>
            </div>
          </div>

          {/* Philosophy Narrative Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Title */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-200"></span>
                <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-400">ARTISTIC BIOGRAPHY</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide font-light">
                Exposing the hidden <span className="italic text-amber-100 font-normal">Symmetry</span> of existence
              </h2>
            </div>

            {/* Summary */}
            <p className="text-zinc-300 font-light text-base md:text-lg leading-relaxed">
              Based between London and Tokyo, I spend my life waiting for shadows to cut concrete structures, or water to catch the winter sunset. My practice values absolute presence. I believe a photograph should be structured with the discipline of architectural blueprints and infused with the raw, emotional weight of classical paintings.
            </p>

            {/* Direct Quote block */}
            <div className="relative border-l-2 border-amber-200/40 pl-6 md:pl-8 space-y-2 py-1">
              <Quote className="w-8 h-8 text-amber-200/10 absolute -top-4 left-4" />
              <p className="font-serif text-lg md:text-xl italic text-white leading-relaxed">
                "If your photos in the shadows have noise, let the noise sing. Light is just our material; shadows are where we carve out depth."
              </p>
              <cite className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mt-2">— Interview with ArtReview Guild, 2026</cite>
            </div>

            {/* Exhibitions & Timeline */}
            <div className="space-y-4">
              <span className="block text-[10px] font-mono uppercase text-zinc-500 tracking-widest">SELECTED EXHIBITIONS HIGHLIGHTS</span>
              <div className="border-t border-white/5 divide-y divide-white/5">
                {exhibitions.map((ex, idx) => (
                  <div key={idx} className="py-3 flex justify-between items-center text-xs md:text-sm font-light">
                    <span className="text-zinc-500 font-mono w-16">{ex.year}</span>
                    <span className="text-zinc-250 font-serif tracking-wide flex-1">{ex.title}</span>
                    <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider">{ex.institution}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Gear Bag Showcase */}
            <div className="border border-white/5 bg-zinc-950/40 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-widest flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-amber-200" />
                  <span>The Camera Bag Toolkit</span>
                </span>
                {/* Selector Pills */}
                <div className="flex gap-2 text-[9px] font-mono uppercase tracking-wider">
                  {(['bodies', 'lenses', 'studio'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveGearTab(tab)}
                      className={`px-3 py-1.5 rounded cursor-pointer transition-all ${
                        activeGearTab === tab
                          ? 'bg-amber-100/10 text-amber-100 border border-amber-200/30'
                          : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid content based on tab */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {gearList[activeGearTab].map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex gap-3 bg-white/2 border border-white/5 p-3 rounded"
                  >
                    <div className="w-5 h-5 rounded-full bg-amber-200/5 flex items-center justify-center shrink-0 border border-amber-200/10 mt-0.5">
                      <Check className="w-3 h-3 text-amber-200" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-zinc-200 font-semibold">{item.name}</span>
                      <span className="block text-[10px] text-zinc-500 mt-1 font-light leading-snug">{item.spec}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
