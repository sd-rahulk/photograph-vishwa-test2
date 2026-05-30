import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, CornerDownRight, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { journalPosts } from '../data/photos';
import { JournalPost } from '../types';

export default function JournalSection() {
  const [selectedPost, setSelectedPost] = useState<JournalPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <section id="journal" className="py-24 border-t border-white/5 relative bg-[#070709]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200"></span>
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-400">THE JOURNAL & ESSAYS</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide font-light">
              Stories behind <span className="italic font-normal text-amber-100">the Glass</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm md:text-base font-light max-w-md leading-relaxed pr-6 md:border-r border-white/10 md:text-right">
            Reflecting on tactile processes, arctic alignments, and the physical relationship between visual storytellers and negative space.
          </p>
        </div>

        {/* Journal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {journalPosts.map((post, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-zinc-950/40 border border-white/5 rounded-2xl overflow-hidden hover:border-amber-200/20 transition-all duration-500 cursor-pointer flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                <img
                  src={post.coverUrl}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute bottom-4 left-4 z-20 bg-zinc-950/80 backdrop-blur-md px-3 py-1 text-[8px] font-mono uppercase tracking-[0.2em] text-amber-200/80 border border-white/5 rounded">
                  {post.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-zinc-500 text-[10px] font-mono uppercase tracking-wider mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-zinc-600" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg text-zinc-100 group-hover:text-amber-100 transition-colors duration-300 leading-snug tracking-wide mb-3">
                    {post.title}
                  </h3>

                  <p className="text-zinc-400 text-xs font-light leading-relaxed mb-6 block truncate line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="flex justify-between items-center border-t border-white/5 pt-4">
                  <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400 group-hover:text-white transition-colors duration-300">
                    Read Essay
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <button
                    onClick={(e) => toggleLike(post.id, e)}
                    className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 text-zinc-400 hover:text-red-400 transition-all cursor-pointer"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors duration-300 ${
                        likedPosts[post.id] ? 'fill-red-400 text-red-400' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-view Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-zinc-950 border border-white/10 max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center border border-white/10 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Large Image Header */}
              <div className="relative h-64 md:h-80 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-black/30 z-10" />
                <img
                  src={selectedPost.coverUrl}
                  alt={selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-6 left-6 md:left-10 z-20 space-y-2 max-w-xl">
                  <span className="bg-amber-200/10 border border-amber-200/20 text-amber-200 text-[9px] font-mono uppercase tracking-widest px-3 py-1 rounded">
                    {selectedPost.category}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white tracking-wide pt-1">
                    {selectedPost.title}
                  </h3>
                </div>
              </div>

              {/* Editorial Body */}
              <div className="p-6 md:p-10 max-h-[50vh] overflow-y-auto space-y-6">
                <div className="flex items-center gap-6 text-zinc-500 text-[10px] font-mono border-b border-white/5 pb-4">
                  <span>DATE: {selectedPost.date}</span>
                  <span>READ: {selectedPost.readTime}</span>
                  <span>COPYRIGHT: A. STERLING STUDIO © 2026</span>
                </div>

                <div className="flex gap-3 text-amber-100 font-serif italic text-lg leading-relaxed max-w-2xl">
                  <CornerDownRight className="w-5 h-5 shrink-0 text-amber-200/60 mt-1" />
                  <p>{selectedPost.excerpt}</p>
                </div>

                <div className="text-zinc-300 font-light text-sm md:text-base leading-relaxed space-y-4">
                  {selectedPost.content.split('\n\n').map((para, pi) => (
                    <p key={pi}>{para}</p>
                  ))}
                </div>

                {/* Closing quote */}
                <div className="border-t border-white/5 pt-6 text-center text-zinc-500 italic text-xs font-serif max-w-md mx-auto">
                  "Every grain, every shadow, represents a second in this vast universe frozen exactly as it was meant to be." • Aurelia
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
