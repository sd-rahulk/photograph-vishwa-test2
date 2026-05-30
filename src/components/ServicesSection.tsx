import { Eye, ShieldCheck, Ruler, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function ServicesSection() {
  const services = [
    {
      num: '01',
      title: 'Editorial & Campaign Photography',
      desc: 'Cinematic visual storytelling and image curation for luxury apparel, haute couture houses, and high-end editorial campaigns looking for a distinct premium profile.',
      process: 'Creative concept direction · Professional photoshoot execution · High-fidelity retouching',
      icon: Eye,
    },
    {
      num: '02',
      title: 'Architectural & Interior Photography',
      desc: 'Exquisite visual and shadow preservation of structural forms, luxury resorts, and high-end residential interiors. Highlighting organic materials, spacing, and solar alignment.',
      process: 'Solar & light alignment study · Medium-format captures · Architectural editorial rights',
      icon: Ruler,
    },
    {
      num: '03',
      title: 'Fine Art Print Commissions',
      desc: 'Bespoke commissions of minimalist landforms, city geometries, or custom conceptual art prints. Produced with authentic archive-grade mineral pigments for physical collectors.',
      process: 'Interior space & layout matching · On-site scouting · Signed limited-run certs',
      icon: ShieldCheck,
    },
  ];

  const brandClients = [
    'Leica Camera AG',
    'Architectural Digest',
    'Vogue Magazine',
    'Tate Modern',
    'Berlin Design Guild',
    'Kyoto Living',
  ];

  return (
    <section id="services" className="py-24 border-t border-white/5 relative bg-[#09090b]">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-amber-200/2 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Brand Client Ticker / Marquee */}
        <div className="border-b border-white/5 pb-12 mb-20 text-center">
          <span className="block text-[10px] tracking-[0.3em] font-mono text-zinc-500 uppercase mb-6">SELECTED CORPORATE & CREATIVE CREDENTIALS</span>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-10 items-center justify-center opacity-70">
            {brandClients.map((brand, idx) => (
              <span
                key={idx}
                className="font-serif text-sm md:text-base text-zinc-400 font-light hover:text-white transition-colors duration-300 select-none tracking-widest uppercase text-center"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200"></span>
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-400">PRODUCTION SERVICES & SCOPE</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide font-light">
              Fine Art & Creative <span className="italic text-amber-100 font-normal">Mediums</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base font-light max-w-sm leading-relaxed pr-6 text-left">
            Each photography commission undergoes rigorous conceptual scoping, site alignment study, and hand-crafted post-production.
          </p>
        </div>

        {/* Services Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((serv, index) => {
            const Icon = serv.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                key={serv.num}
                className="group relative bg-[#0c0c0f] border border-white/5 rounded-2xl p-8 md:p-10 hover:border-amber-200/15 duration-500 transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Thin card accent gradient */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-amber-200/0 via-amber-200/10 to-amber-200/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div>
                  {/* Floating index */}
                  <div className="flex justify-between items-center mb-10">
                    <span className="font-mono text-xs text-amber-200/40 tracking-widest">{serv.num} / PROCESS</span>
                    <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center bg-zinc-950 text-zinc-400 group-hover:text-amber-100 group-hover:border-amber-200/20 transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl text-white tracking-wide mb-4 group-hover:text-amber-100 transition-colors duration-300">
                    {serv.title}
                  </h3>
                  
                  <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8">
                    {serv.desc}
                  </p>
                </div>

                {/* Workflow Footer spec */}
                <div className="border-t border-white/5 pt-6 text-xs font-mono">
                  <span className="block text-zinc-500 text-[9px] uppercase tracking-wider mb-2">SERVICE WORKFLOW OUTLINE</span>
                  <span className="text-zinc-300 leading-snug">{serv.process}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Artistic Note / Callout */}
        <div className="mt-16 bg-zinc-950/40 border border-white/5 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-amber-200/5 border border-amber-200/10 flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-amber-200" />
            </div>
            <div>
              <span className="block font-serif text-sm text-zinc-100 tracking-wide">Looking for a custom project style?</span>
              <span className="block text-xs font-light text-zinc-400 mt-0.5">Let us collaborate to build custom styling, lighting, or specific locations.</span>
            </div>
          </div>
          <button className="text-xs uppercase tracking-widest font-mono text-amber-100 group flex items-center gap-2 hover:text-white transition-colors">
            <span>Learn Creative Process</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 duration-300 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
