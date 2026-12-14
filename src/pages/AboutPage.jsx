import { Link } from 'react-router-dom';
import { Sparkles, Award, Layers } from 'lucide-react';
import FabricCraftSection from '../components/home/FabricCraftSection';

export default function AboutPage() {
  return (
    <div className="bg-obsidian text-alabaster">
      <section className="py-20 lg:py-28 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne font-semibold">
            Our Heritage &amp; Vision
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl leading-tight">
            One Garment. Perfected Without Compromise.
          </h1>
          <p className="text-ash text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            Born in <strong className="text-alabaster">Madurai, Tamil Nadu</strong>, AARA CLOTHINGS was founded
            around a singular obsession: perfecting the modern men&apos;s luxury T-shirt. Instead of chasing fast-fashion
            clutter, we dedicate 100% of our atelier craft to heavyweight 300 GSM interlock knits, double-mercerized Supima
            cotton, and tailored silhouettes that embody <span className="text-champagne">YOUR STYLE. YOUR IDENTITY.</span>
          </p>
          <div className="pt-4">
            <Link
              to="/shop"
              className="inline-block px-8 py-4 rounded-full bg-champagne text-obsidian text-xs uppercase tracking-[0.2em] font-bold hover:bg-alabaster transition"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-alabaster text-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Layers,
              title: 'Obsessive GSM Weight',
              desc: 'From 220 GSM silk-touch Supima to 310 GSM mock-neck knits, every gram is balanced for drape and Indian climate comfort.',
            },
            {
              icon: Award,
              title: 'Zero-Sag Construction',
              desc: 'Twin-needle shoulder reinforcement and 28mm high-recovery collar ribbing built to survive 50+ washes without losing form.',
            },
            {
              icon: Sparkles,
              title: 'Quiet Luxury Palette',
              desc: 'Rooted in Obsidian Black, Cognac Bronze, Champagne Sand, and Warm Alabaster for effortless everyday pairing.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white p-8 rounded-3xl border border-[#E6DFD3] space-y-3">
                <div className="w-11 h-11 rounded-full bg-obsidian text-champagne flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="text-sm text-ash leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <FabricCraftSection />
    </div>
  );
}
