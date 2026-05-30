import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ArrowRight,
  MapPin,
  Calendar,
  Lock,
  Instagram,
  Heart,
  MessageSquare,
  Sparkles,
  Award,
  ChevronLeft,
  ChevronRight,
  Info
} from 'lucide-react';

import { photos, testimonials, pricingPackages } from './data/photos';
import { Photo, PhotoCategory } from './types';

// Importing Custom Modular Components
import Navbar from './components/Navbar';
import Lightbox from './components/Lightbox';
import InquiryForm from './components/InquiryForm';
import JournalSection from './components/JournalSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';

export default function App() {
  const [activeTab, setActiveTab] = useState<PhotoCategory>('all');
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  // Hero Carousel State
  const featuredPhotos = photos.filter((p) => p.featured);
  const [heroIndex, setHeroIndex] = useState(0);

  // Testimonials Carousel State
  const [tIndex, setTIndex] = useState(0);

  // Auto-rotate hero images for immersive background look
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % featuredPhotos.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredPhotos.length]);

  // Handle section scrolling tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'portfolio', 'about', 'services', 'pricing', 'journal', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filtered Photo List
  const filteredPhotos = photos.filter(
    (photo) => activeTab === 'all' || photo.category === activeTab
  );

  // Lightbox functions
  const activePhotosList = filteredPhotos;
  const currentIdx = activePhotosList.findIndex((p) => p.id === selectedPhotoId);

  const handleNextPhoto = () => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + 1) % activePhotosList.length;
    setSelectedPhotoId(activePhotosList[nextIdx].id);
  };

  const handlePrevPhoto = () => {
    if (currentIdx === -1) return;
    const prevIdx = (currentIdx - 1 + activePhotosList.length) % activePhotosList.length;
    setSelectedPhotoId(activePhotosList[prevIdx].id);
  };

  // Select a pricing package and auto-scroll to Inquiry form with focus
  const handleSelectPackage = (pkgId: string) => {
    const formElement = document.getElementById('contact');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
      // Minor timeout to coordinate scroll and focus
      setTimeout(() => {
        const select = document.querySelector('select');
        if (select) {
          select.value = pkgId;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.focus();
        }
      }, 850);
    }
  };

  // Instagram feed simulation assets
  const instagramFeed = [
    {
      id: 'ig-1',
      url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      likes: '1.2k',
      comments: '34'
    },
    {
      id: 'ig-2',
      url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
      likes: '960',
      comments: '18'
    },
    {
      id: 'ig-3',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
      likes: '2.4k',
      comments: '56'
    },
    {
      id: 'ig-4',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      likes: '1.8k',
      comments: '42'
    },
    {
      id: 'ig-5',
      url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80',
      likes: '1.5k',
      comments: '29'
    },
    {
      id: 'ig-6',
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
      likes: '3.1k',
      comments: '88'
    }
  ];

  const currentHeroPhoto = featuredPhotos[heroIndex];

  return (
    <div className="bg-[#050507] text-zinc-100 min-h-screen selection:bg-amber-100/10 selection:text-amber-100 antialiased font-sans relative">
      
      {/* Immersive Audio/Fine Art statement tag (top margin decoration omitted to prevent clutter, keeping clean boundaries) */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
      >
        {/* Background Image Slider with fine zoom */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroPhoto.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.6, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <img
                src={currentHeroPhoto.url}
                alt={currentHeroPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Vignette Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-black/60 z-1" />
          <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,#050507_98%] opacity-70 z-1" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-12 h-full flex flex-col justify-end pb-20 md:pb-24">
          <div className="space-y-6 md:space-y-8 max-w-4xl">
            {/* Minimal award category badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_#fde047]"></span>
              <span className="text-[10px] uppercase font-mono tracking-[0.35em] text-amber-150">AURA PHOTOGRAPHY ARCHIVE</span>
              <span className="text-zinc-650 font-mono text-xs">•</span>
              <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-zinc-400">London & Tokyo</span>
            </motion.div>

            {/* Impact Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-wide leading-[1.05] text-zinc-150 font-light"
            >
              Sensitivity & <br />
              <span className="italic font-normal text-amber-100">Absolute Silence</span>
            </motion.h1>

            {/* Narration Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-zinc-350 text-sm md:text-base font-light max-w-xl leading-relaxed font-sans"
            >
              Preserving spatial depth, structural narratives, and raw lifestyle aesthetics with Leica rangefinder lenses and Hasselblad digital back assemblies.
            </motion.p>

            {/* Interactive Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4"
            >
              <button
                onClick={() => handleNavigate('portfolio')}
                className="group flex items-center gap-3 bg-amber-100/10 hover:bg-amber-100/20 border border-amber-200/25 text-white px-7 py-3.5 rounded-full font-mono text-xs uppercase tracking-widest duration-300 transform transition-all cursor-pointer shadow-lg shadow-black/20"
              >
                <span>Explore Fine Artworks</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 duration-300 transition-transform" />
              </button>

              <button
                onClick={() => handleNavigate('contact')}
                className="group font-mono text-[10px] uppercase tracking-widest text-zinc-400 hover:text-white transition-colors duration-300 py-3.5 px-6"
              >
                Book Custom shoot
              </button>
            </motion.div>
          </div>

          {/* Active Banner Specs */}
          <div className="absolute bottom-20 md:bottom-24 right-6 md:right-12 text-right hidden md:block">
            <motion.div
              key={currentHeroPhoto.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 0.6, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-1 font-mono hover:opacity-100 transition-opacity duration-300 text-[9px]"
            >
              <span className="block text-amber-200 uppercase tracking-widest">PROTAGONIST CHANNELS</span>
              <span className="block text-zinc-300 text-xs italic font-serif tracking-wide mt-1">{currentHeroPhoto.title}</span>
              <span className="block text-zinc-500 mt-1 uppercase tracking-wider">{currentHeroPhoto.settings} ({currentHeroPhoto.location})</span>
            </motion.div>
          </div>

          {/* Scrolling Indicator Footer */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40 hover:opacity-80 transition-all">
            <span className="text-[8px] font-mono tracking-widest uppercase">SCROLL FOR RETROSPECTIVES</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section id="portfolio" className="py-24 border-t border-white/5 relative bg-[#050507]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-200"></span>
                <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-400">FINE ART ARCHIVE GRID</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide font-light">
                Selected <span className="italic font-normal text-amber-100">Exhibition Plates</span>
              </h2>
            </div>
            
            <p className="text-zinc-400 text-sm font-light max-w-sm leading-relaxed pr-4">
              Explore dynamic framing categories. Clicking on any exhibition plate reveals custom camera EXIF data and its storytelling origins.
            </p>
          </div>

          {/* Taxonomy Filters Row */}
          <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-6 mb-12">
            {(['all', 'editorial', 'architectural', 'fine-art', 'lifestyle'] as const).map((category) => {
              const count = category === 'all'
                ? photos.length
                : photos.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] transition-all duration-300 select-none cursor-pointer rounded-full border ${
                    activeTab === category
                      ? 'bg-amber-150/10 text-amber-100 border-amber-200/30 font-medium'
                      : 'text-zinc-400 hover:text-white border-transparent hover:border-white/5 bg-white/2'
                  }`}
                >
                  {category.replace('-', ' ')} <span className="text-[9px] text-zinc-500 font-normal ml-0.5 ml-1">[{count}]</span>
                </button>
              );
            })}
          </div>

          {/* Photo Gallery Grid - Asymmetric Layout to look completely creative & luxurious */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo, index) => {
                // Generate alternate sizing parameters dynamically for asymmetric feel
                const isLarge = index % 4 === 1; // Creates alternate design flow rhythm
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5 }}
                    key={photo.id}
                    onClick={() => setSelectedPhotoId(photo.id)}
                    className={`group relative bg-[#0c0c0f] rounded-2xl overflow-hidden border border-white/5 hover:border-amber-200/20 cursor-pointer shadow-lg hover:shadow-black transition-all duration-500 ${
                      isLarge ? 'md:col-span-2' : ''
                    }`}
                  >
                    {/* Immersive Photo Frame */}
                    <div className="relative aspect-[3/2] overflow-hidden">
                      {/* Gentle shadow scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                      <img
                        src={photo.url}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-transform ease-out"
                      />

                      {/* Floating Specs Label under grid (Hasselblad vibe) */}
                      <span className="absolute top-4 left-4 z-20 bg-zinc-950/85 backdrop-blur-md px-2.5 py-1 text-[8px] font-mono uppercase tracking-[0.2em] text-zinc-450 border border-white/5 rounded-md">
                        {photo.camera.split(' ')[0]}
                      </span>
                    </div>

                    {/* Frame Footer details */}
                    <div className="p-5 flex justify-between items-center bg-zinc-950/20 border-t border-white/5 group-hover:bg-[#0c0c0f] transition-colors duration-500">
                      <div>
                        {/* Title & Metadata specs */}
                        <div className="flex gap-2 items-center text-[9px] font-mono uppercase text-zinc-500 tracking-widest mb-1">
                          <span>{photo.location}</span>
                          <span>•</span>
                          <span>{photo.year}</span>
                        </div>
                        <h3 className="font-serif text-lg text-zinc-200 group-hover:text-amber-100 transition-colors duration-350 tracking-wide font-light">
                          {photo.title}
                        </h3>
                      </div>

                      {/* Technical specifications overlay details */}
                      <div className="text-right shrink-0">
                        <span className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest">SHUTTER SPEC</span>
                        <span className="text-[10px] text-amber-200/50 font-mono tracking-widest">{photo.settings.split(' · ')[0]}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Empty fallback state */}
          {filteredPhotos.length === 0 && (
            <div className="py-20 text-center border border-dashed border-white/10 rounded-2xl">
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider">No plates compiled in this category yet.</p>
            </div>
          )}

        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Rates & Packages Section */}
      <section id="pricing" className="py-24 border-t border-white/5 relative bg-[#050507]">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-200/2 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-200"></span>
                <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-400">CREATIVE PRICING SCHEDULING</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide font-light">
                Commission <span className="italic font-normal text-amber-100">Rates & Packages</span>
              </h2>
            </div>
            <p className="text-zinc-400 text-sm font-light max-w-sm leading-relaxed pr-6 text-left">
              Bespoke financial layouts based on shoot durations, editorial requirements, equipment, and licensing rights.
            </p>
          </div>

          {/* Packages Columns layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative rounded-2xl md:rounded-3xl p-8 flex flex-col justify-between overflow-hidden shadow-xl transition-all duration-500 border ${
                  pkg.popular
                    ? 'bg-zinc-950/80 border-amber-200/30 scale-102 lg:-translate-y-2'
                    : 'bg-zinc-950/30 border-white/5 hover:border-white/10'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute top-4 right-4 bg-amber-250/20 border border-amber-200/30 text-amber-200 text-[8px] font-mono uppercase tracking-[0.25em] px-2.5 py-1 rounded">
                    Popular Framework
                  </span>
                )}

                <div>
                  {/* Name, Decscription, Price */}
                  <div className="border-b border-white/5 pb-6 mb-6">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{pkg.duration}</span>
                    <h3 className="font-serif text-2xl text-zinc-100 tracking-wide mt-2">{pkg.name}</h3>
                    <p className="text-zinc-400 text-xs font-light tracking-wide mt-2 min-h-12 leading-relaxed">
                      {pkg.description}
                    </p>
                    <div className="mt-4 flex items-baseline">
                      <span className="font-serif text-4xl font-normal text-white tracking-wider">{pkg.price}</span>
                    </div>
                  </div>

                  {/* Bullet points outline */}
                  <div className="space-y-4 mb-8">
                    <span className="block text-[8px] font-mono uppercase text-zinc-500 tracking-widest">OUTCOMES INCLUDE</span>
                    <ul className="space-y-3 font-mono text-[10px] text-zinc-300">
                      {pkg.deliverables.map((item, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <span className="text-amber-200/60 mt-0.5">•</span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Action button */}
                <button
                  onClick={() => handleSelectPackage(pkg.id)}
                  className={`w-full py-3 px-5 rounded-lg text-center font-mono text-[10px] uppercase tracking-widest cursor-pointer duration-300 transition-all ${
                    pkg.popular
                      ? 'bg-amber-100 text-zinc-950 hover:bg-amber-200 font-semibold'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10 hover:border-white/20'
                  }`}
                >
                  Select & Schedule
                </button>
              </div>
            ))}
          </div>

          {/* Inline custom note */}
          <div className="mt-12 text-center text-zinc-500 text-[10px] font-mono max-w-lg mx-auto flex items-center justify-center gap-1.5 bg-zinc-950/20 p-3 rounded border border-white/2">
            <Info className="w-3.5 h-3.5 text-zinc-500" />
            <span>Studio custom rates begin at $350/Hr for commercial licensing outside defined scales.</span>
          </div>
        </div>
      </section>

      {/* Testimonials Review Slider segment */}
      <section className="py-24 border-t border-white/5 bg-[#09090b] relative">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10 text-center">
          
          <div className="space-y-3 mb-10">
            <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-500">CLIENT ARCHIVE TESTIMONIALS</span>
            <p className="font-serif text-xl text-zinc-300 italic">Letters from patrons and editorial commissions</p>
          </div>

          {/* Carousel Body component */}
          <div className="relative min-h-[350px] sm:min-h-[250px] flex items-center justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={tIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mx-auto space-y-6"
              >
                {/* Visual quote box */}
                <span className="text-6xl font-serif text-amber-200/10 select-none block leading-none">“</span>
                
                <p className="font-serif text-lg md:text-2xl text-zinc-200 leading-relaxed font-light px-4 md:px-10">
                  {testimonials[tIndex].quote}
                </p>

                <div className="space-y-1">
                  <span className="block font-mono text-xs uppercase tracking-widest text-amber-200 font-semibold">
                    {testimonials[tIndex].author}
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                    {testimonials[tIndex].role} · <span className="text-zinc-400">{testimonials[tIndex].company}</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Quick buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setTIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-9 h-9 flex items-center justify-center border border-white/10 rounded-full text-zinc-500 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setTIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    tIndex === idx ? 'w-5 bg-amber-200' : 'bg-white/10 hover:bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setTIndex((prev) => (prev + 1) % testimonials.length)}
              className="w-9 h-9 flex items-center justify-center border border-white/10 rounded-full text-zinc-500 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Optional Editorial Journal Section */}
      <JournalSection />

      {/* Social Media Instagram Integration Section */}
      <section className="py-24 border-t border-white/5 relative bg-[#050507]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <div className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-amber-200/60" />
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400">INSTAGRAM REAL-TIME INSIGHT</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide font-light">
              Follow <span className="italic text-amber-100">@aurelia.sterling</span>
            </h2>
            <p className="text-zinc-500 text-xs font-mono max-w-md">
              Behind-the-scenes clips, equipment testing, travel snapshots, and live raw updates from our global editorial production.
            </p>
          </div>

          {/* Authentic Instagram Replica Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramFeed.map((post) => (
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                key={post.id}
                className="group relative aspect-square bg-[#0c0c0f] border border-white/5 rounded-xl overflow-hidden shadow-lg"
              >
                {/* Image Grid with Referrer policy safety */}
                <img
                  src={post.url}
                  alt="Aurelia Sterling Instagram Grid Piece"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                />

                {/* Overlying metric count on hover */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 z-15 flex items-center justify-center gap-4 text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-white">
                    <Heart className="w-3.5 h-3.5 fill-amber-200/70 text-amber-200/70" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1.5 text-white">
                    <MessageSquare className="w-3.5 h-3.5 text-zinc-300" />
                    {post.comments}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/2 hover:bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 text-xs font-mono uppercase tracking-widest px-6 py-3 rounded-full text-zinc-200"
            >
              <span>Connect on Instagram</span>
              <Instagram className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </section>

      {/* Inquiry Form Reservation Segment */}
      <section id="contact" className="py-24 border-t border-white/5 relative bg-[#09090b]">
        <div className="max-w-[1300px] mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Context Left Column detail */}
            <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-200"></span>
                  <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-400">CONNECT & BRIEF</span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide font-light">
                  Reserve a <span className="italic text-amber-100 font-normal">Production</span>
                </h2>
              </div>

              <p className="text-zinc-400 font-light text-sm md:text-base leading-relaxed">
                Whether you wish to commission an architectural collection in Milan, capture an editorial campaign, or request limited museum prints—the first step is a custom briefing.
              </p>

              {/* Direct Info list details */}
              <div className="space-y-6 pt-4 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/3 border border-white/5 flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-amber-200/60" />
                  </div>
                  <div>
                    <span className="block text-[8px] text-zinc-500 uppercase tracking-widest">Office Hours</span>
                    <span className="text-zinc-300">10:00 – 18:00 (GMT) · Mon to Fri</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/3 border border-white/5 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-amber-200/60" />
                  </div>
                  <div>
                    <span className="block text-[8px] text-zinc-500 uppercase tracking-widest">Secure Client Portal</span>
                    <span className="text-zinc-300">Encrypted Delivery via PhotoShare</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 text-[10px] text-zinc-500 leading-relaxed font-light max-w-sm">
                * Our booking calendar coordinates months in advance. Commemorative seasons (autumn forest foliage, alpine winter snow grids, Marrakech warm desert seasons) should book early.
              </div>
            </div>

            {/* Interactive Form Context Column */}
            <div className="lg:col-span-8">
              <InquiryForm />
            </div>

          </div>

        </div>
      </section>

      {/* Global Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#050507] text-zinc-500 text-xs font-mono relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          <div className="space-y-1">
            <span className="font-serif text-sm tracking-[0.2em] text-white uppercase block">Aurelia Sterling</span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-zinc-650">FINE ART & EDITORIAL ARCHIVE © 2026. ALL RIGHTS RESERVED.</span>
          </div>

          {/* Social credentials lists */}
          <div className="flex gap-6 text-zinc-400">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-100 transition-colors">Instagram</a>
            <span>/</span>
            <a href="#" className="hover:text-amber-100 transition-colors">Vimeo</a>
            <span>/</span>
            <a href="#" className="hover:text-amber-100 transition-colors">Behance</a>
            <span>/</span>
            <a href="#" className="hover:text-amber-100 transition-colors">Terms of Print License</a>
          </div>

        </div>
      </footer>

      {/* Fullscreen EXIF Data Lightbox Viewer Modal */}
      <Lightbox
        photos={photos}
        activePhotoId={selectedPhotoId}
        onClose={() => setSelectedPhotoId(null)}
        onNext={handleNextPhoto}
        onPrev={handlePrevPhoto}
      />

    </div>
  );
}
