import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export default function HeroSection({ featuredProduct, onQuickInspect }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 24;
    setMousePos({ x, y });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-[88vh] flex items-center overflow-hidden bg-obsidian border-b border-white/10"
    >
      {/* Dynamic Ambient Cognac & Champagne Glow (Shopify-inspired kinetic aura) */}
      <motion.div
        animate={{ x: mousePos.x * 1.5, y: mousePos.y * 1.5 }}
        transition={{ type: 'spring', stiffness: 70, damping: 25 }}
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-cognac/25 blur-[130px]"
      />
      <motion.div
        animate={{ x: -mousePos.x, y: -mousePos.y }}
        transition={{ type: 'spring', stiffness: 60, damping: 25 }}
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-champagne/12 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-champagne/30 bg-champagne/5 text-champagne text-xs uppercase tracking-[0.22em]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Men&apos;s Luxury T-Shirt Atelier • Autumn / Winter</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.03] tracking-tight text-alabaster"
          >
            Architectural{' '}
            <span className="italic text-champagne">Tees</span>
            <br />
            Engineered For{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-champagne via-[#E8CCA0] to-cognac">
              Modern Men.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="text-ash text-base sm:text-lg max-w-xl leading-relaxed"
          >
            Exclusively crafted men&apos;s luxury T-shirts. Heavyweight 300 GSM Supima interlock,
            double-mercerized finishes, and tailored silhouettes designed under{' '}
            <strong className="text-alabaster font-medium">AARA CLOTHINGS</strong> — Your Style.
            Your Identity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 bg-champagne hover:bg-alabaster text-obsidian px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 shadow-[0_0_40px_rgba(216,178,122,0.25)]"
            >
              <span>Shop Men&apos;s Tees</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#craft"
              className="inline-flex items-center gap-3 border border-white/20 hover:border-champagne text-alabaster hover:text-champagne px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
            >
              <span>Explore 300 GSM Craft</span>
            </a>
          </motion.div>

          {/* Luxury Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-lg"
          >
            <div>
              <p className="font-display text-2xl text-champagne font-semibold">300</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-ash mt-1">Peak GSM Knit</p>
            </div>
            <div>
              <p className="font-display text-2xl text-champagne font-semibold">100%</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-ash mt-1">Men&apos;s Tees Only</p>
            </div>
            <div>
              <p className="font-display text-2xl text-champagne font-semibold">4.9★</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-ash mt-1">Client Rating</p>
            </div>
          </motion.div>
        </div>

        {/* Right: Interactive Editorial Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="lg:col-span-5 relative"
        >
          <motion.div
            animate={{ x: mousePos.x * 0.35, y: mousePos.y * 0.35 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="relative rounded-3xl overflow-hidden border border-champagne/25 bg-onyx shadow-[0_30px_90px_rgba(0,0,0,0.75)] group"
          >
            <img
              src={featuredProduct.images[0]}
              alt={featuredProduct.name}
              className="w-full h-[520px] sm:h-[580px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

            <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="px-3.5 py-1.5 rounded-full bg-obsidian/75 backdrop-blur-md border border-champagne/30 text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> {featuredProduct.gsm} GSM Heavyweight
              </span>
              <span className="px-3 py-1.5 rounded-full bg-cognac text-[10px] uppercase tracking-[0.18em] text-alabaster font-bold">
                Hero Drop
              </span>
            </div>

            <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-obsidian/80 backdrop-blur-xl border border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                  {featuredProduct.subtitle}
                </p>
                <Link
                  to={`/product/${featuredProduct.id}`}
                  className="font-serif text-xl text-alabaster hover:text-champagne transition mt-0.5 block"
                >
                  {featuredProduct.name}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-bold text-champagne">
                    {formatINR(featuredProduct.salePrice)}
                  </span>
                  <span className="text-xs text-ash line-through">
                    {formatINR(featuredProduct.price)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onQuickInspect(featuredProduct)}
                className="shrink-0 px-4 py-2.5 rounded-full bg-alabaster hover:bg-champagne text-obsidian text-[11px] uppercase tracking-[0.16em] font-bold transition cursor-pointer"
              >
                Quick View
              </button>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-3 absolute -left-8 top-1/3 bg-onyx/95 backdrop-blur-xl border border-champagne/30 px-4 py-3 rounded-2xl shadow-2xl"
          >
            <div className="w-9 h-9 rounded-full bg-cognac/30 flex items-center justify-center text-champagne">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-alabaster">Zero-Sag Rib Collar</p>
              <p className="text-[11px] text-ash">Tested 50+ Wash Cycles</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
