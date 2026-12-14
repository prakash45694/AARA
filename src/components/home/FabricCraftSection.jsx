import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FABRIC_PILLARS } from '../../data/tshirts';
import { CheckCircle2 } from 'lucide-react';

export default function FabricCraftSection() {
  const [activeTab, setActiveTab] = useState(FABRIC_PILLARS[0]);

  return (
    <section id="craft" className="bg-obsidian text-alabaster py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
            Textile Engineering
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mt-2 leading-tight">
            Why an AARA Tee Feels Different From Second One.
          </h2>
        </div>

        <div className="flex flex-wrap gap-3 mt-10">
          {FABRIC_PILLARS.map((pillar) => {
            const active = activeTab.id === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveTab(pillar)}
                className={`relative px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition cursor-pointer ${
                  active ? 'text-obsidian' : 'text-alabaster/75 border border-white/15 hover:border-champagne/50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="craft-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-champagne"
                  />
                )}
                <span className="relative z-10">{pillar.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-onyx overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.38 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 space-y-6">
                <span className="inline-block px-3 py-1 rounded-md bg-cognac/30 border border-cognac text-champagne text-[11px] uppercase tracking-[0.2em] font-semibold">
                  {activeTab.badge}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-alabaster leading-snug">
                  {activeTab.title}
                </h3>
                <p className="text-ash leading-relaxed">{activeTab.description}</p>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {activeTab.stats.map((st) => (
                    <div key={st.label}>
                      <p className="text-sm sm:text-base font-bold text-champagne">{st.value}</p>
                      <p className="text-[11px] uppercase tracking-wider text-ash mt-1">{st.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs text-alabaster/80 pt-2">
                  <CheckCircle2 className="w-4 h-4 text-champagne" />
                  <span>Pre-shrunk, bio-washed &amp; quality-inspected in Madurai, India.</span>
                </div>
              </div>

              <div className="lg:col-span-6 h-80 lg:h-[500px] relative overflow-hidden">
                <img
                  src={activeTab.image}
                  alt={activeTab.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-onyx via-transparent to-transparent lg:block hidden" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
