import React, { useState } from 'react';
import { Mail, Calendar, Sparkles, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { pricingPackages } from '../data/photos';

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    packageId: pricingPackages[0].id,
    date: '',
    direction: '',
    agree: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedPackage = pricingPackages.find((p) => p.id === formData.packageId) ?? pricingPackages[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date) return;

    setIsSubmitting(true);
    // Simulate premium API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="w-full bg-zinc-950/60 border border-white/5 rounded-2xl md:rounded-3xl p-6 md:p-10 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-200/5 rounded-full blur-[100px] pointer-events-none"></div>

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="inquiry-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="border-b border-white/5 pb-4">
              <span className="text-[10px] tracking-[0.3em] font-mono uppercase text-amber-200/60">RESERVATION HUB</span>
              <h3 className="font-serif text-2xl md:text-3xl text-white tracking-wide mt-2">Brief Your Creative Vision</h3>
              <p className="text-zinc-400 text-sm font-light mt-1">Let us outline the narrative scope, schedules, and styling.</p>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Gabriel Sterling"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/3 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-200/40 focus:bg-white/5 transition-all"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400">Email Address *</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="E.g. gabriel@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/3 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-amber-200/40 focus:bg-white/5 transition-all"
                  />
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* Package Dropdown */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400">Select Production Scope *</label>
                <select
                  value={formData.packageId}
                  onChange={(e) => setFormData({ ...formData, packageId: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-lg px-4 py-3 text-zinc-200 text-sm focus:outline-none focus:border-amber-200/40 transition-all font-mono"
                >
                  {pricingPackages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Session Date */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400">Target Production Date *</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-white/3 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-zinc-200 text-sm focus:outline-none focus:border-amber-200/40 focus:bg-white/5 transition-all font-mono"
                  />
                  <Calendar className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
                </div>
              </div>
            </div>

            {/* Narrative Context Direction */}
            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-mono tracking-widest text-zinc-400">Styling, Aesthetic Direction or Mood Description</label>
              <textarea
                rows={4}
                placeholder="Give details about your preferred location, color palette accents, styling ideas, references or general narrative goals..."
                value={formData.direction}
                onChange={(e) => setFormData({ ...formData, direction: e.target.value })}
                className="w-full bg-white/3 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-200/40 focus:bg-white/5 transition-all resize-none"
              />
            </div>

            {/* Dynamic Interactive Estimate Panel */}
            <div className="bg-white/2 rounded-xl p-4 md:p-6 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">SELECTED FRAMEWORK PLAN</span>
                <span className="font-serif text-lg text-amber-100 block mt-0.5">{selectedPackage.name}</span>
                <span className="text-zinc-400 text-xs mt-1 block font-light leading-relaxed max-w-md">{selectedPackage.description}</span>
              </div>
              <div className="text-right shrink-0 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">ESTIMATED PRODUCTION FEE</span>
                <span className="font-serif text-3xl text-white tracking-widest">{selectedPackage.price}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative flex items-center justify-center gap-3 bg-amber-100/10 hover:bg-amber-100/20 border border-amber-200/25 text-white py-4 rounded-xl font-mono text-xs uppercase tracking-widest duration-300 transition-all cursor-pointer overflow-hidden disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Transmitting Proposal...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 text-amber-200/75 group-hover:scale-110 transition-transform duration-300" />
                  <span>Submit Inquiry Pitch</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="relative">
              <div className="w-20 h-20 bg-amber-200/5 rounded-full blur-xl absolute -inset-1 animate-pulse"></div>
              <CheckCircle2 className="w-16 h-16 text-amber-200 relative z-10 mx-auto" />
            </div>

            <div className="space-y-2 max-w-md">
              <h3 className="font-serif text-2xl md:text-3xl text-white leading-snug">Proposal Transmitted</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Thank you, <span className="text-amber-100 font-normal">{formData.name}</span>. I have received your vision notes regarding <span className="text-amber-100 font-normal">{selectedPackage.name}</span> in Marrakech, Norway, or private studio.
              </p>
            </div>

            {/* Details Receipt */}
            <div className="bg-white/2 border border-white/5 rounded-xl p-5 w-full max-w-sm text-left text-xs font-mono py-4 space-y-3">
              <div className="flex justify-between border-b border-white/5 pb-2 text-zinc-500">
                <span>ESTIMATE RECEIPT ID #</span>
                <span>{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">CLIENT</span>
                <span className="text-zinc-300">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">ESTIMATE FEE</span>
                <span className="text-amber-100">{selectedPackage.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">ESTIMATED PRODUCTION DATE</span>
                <span className="text-zinc-300 font-mono">{formData.date}</span>
              </div>
            </div>

            <p className="text-[10px] text-zinc-500 font-mono tracking-wide">
              * A creative briefing deck and location proposal will land in your box within 24 hours.
            </p>

            <button
              onClick={() => {
                setIsSuccess(false);
                setFormData({
                  name: '',
                  email: '',
                  packageId: pricingPackages[0].id,
                  date: '',
                  direction: '',
                  agree: true,
                });
              }}
              className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
            >
              Submit Another Brief
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
