import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Camera, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Photo } from '../types';

interface LightboxProps {
  photos: Photo[];
  activePhotoId: string | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({ photos, activePhotoId, onClose, onNext, onPrev }: LightboxProps) {
  const activePhoto = photos.find((p) => p.id === activePhotoId);

  useEffect(() => {
    if (!activePhotoId) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activePhotoId, onClose, onNext, onPrev]);

  if (!activePhoto) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto"
      >
        {/* Top Control Bar */}
        <div className="flex justify-between items-center px-6 md:px-12 py-6 border-b border-white/5 bg-gradient-to-b from-black/80 to-transparent fixed top-0 w-full z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] tracking-[0.3em] font-mono uppercase text-zinc-500">EXHIBITION PLATE</span>
            <span className="text-[10px] font-mono text-amber-200/50">•</span>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-zinc-300">{activePhoto.category}</span>
          </div>
          
          <button
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-full text-zinc-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Box */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-center pt-24 pb-12 px-6 md:px-16 gap-8 max-w-[1700px] mx-auto w-full">
          
          {/* Navigation & Image Stage */}
          <div className="relative flex-1 flex items-center justify-center w-full h-[40vh] sm:h-[55vh] lg:h-[75vh]">
            {/* Left Button */}
            <button
              onClick={onPrev}
              className="absolute left-0 md:-left-4 z-20 w-11 h-11 flex items-center justify-center border border-white/10 rounded-full text-zinc-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Photo Stage container */}
            <motion.div
              layoutId={`img-container-${activePhoto.id}`}
              className="relative max-w-full max-h-full aspect-[3/4] sm:aspect-auto flex items-center justify-center rounded overflow-hidden shadow-2xl shadow-black"
            >
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[40vh] sm:max-h-[52vh] lg:max-h-[72vh] object-contain rounded"
              />
            </motion.div>

            {/* Right Button */}
            <button
              onClick={onNext}
              className="absolute right-0 md:-right-4 z-20 w-11 h-11 flex items-center justify-center border border-white/10 rounded-full text-zinc-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Details Sidebar overlay or panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="w-full lg:w-[420px] bg-zinc-950/40 p-6 md:p-8 rounded-2xl border border-white/5 shrink-0 flex flex-col justify-between"
          >
            {/* Context Heading */}
            <div>
              <div className="flex gap-2 items-center text-zinc-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-4">
                <MapPin className="w-3.5 h-3.5 text-amber-200/40" />
                <span>{activePhoto.location}</span>
                <span>•</span>
                <span>{activePhoto.year}</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-4xl text-zinc-100 tracking-wide mb-4">
                {activePhoto.title}
              </h2>

              <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6 font-light">
                {activePhoto.story}
              </p>
            </div>

            {/* Camera Technical Metadata block */}
            <div className="border-t border-white/5 pt-6 mt-2">
              <div className="flex items-center gap-1.5 mb-4 text-xs font-mono uppercase text-zinc-500 tracking-widest">
                <Camera className="w-3.5 h-3.5 text-zinc-400" />
                <span>Shot Technical Specifications</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="border-l border-amber-200/20 pl-3">
                  <span className="block text-[8px] font-mono uppercase text-zinc-500 tracking-wider">Camera Body</span>
                  <span className="text-xs text-zinc-300 font-mono mt-0.5 block">{activePhoto.camera}</span>
                </div>
                <div className="border-l border-amber-200/20 pl-3">
                  <span className="block text-[8px] font-mono uppercase text-zinc-500 tracking-wider">Lens Assembly</span>
                  <span className="text-xs text-zinc-300 font-mono mt-0.5 block truncate" title={activePhoto.lens}>{activePhoto.lens}</span>
                </div>
                <div className="border-l border-amber-200/20 pl-3 col-span-2">
                  <span className="block text-[8px] font-mono uppercase text-zinc-500 tracking-wider">Exposure Specs</span>
                  <span className="text-xs text-amber-200/70 font-mono mt-0.5 block">{activePhoto.settings}</span>
                </div>
              </div>

              {/* Dynamic artistic signature badge */}
              <div className="mt-8 flex items-center justify-between text-[10px] font-mono text-zinc-500 border-t border-white/5 pt-4">
                <span className="tracking-widest">AURELIA STERLING © ARCHIVE</span>
                <span className="flex items-center gap-1 text-amber-200/30">
                  <Sparkles className="w-3 h-3" />
                  <span>Verified Edition</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
