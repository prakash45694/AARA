import { useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../../data/tshirts';
import { useStore } from '../../context/StoreContext';

export default function TestimonialsNewsletter() {
  const [email, setEmail] = useState('');
  const { showToast } = useStore();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Welcome to AARA Privé', '15% code AARA15 unlocked for your first drop');
    setEmail('');
  };

  return (
    <section className="bg-alabaster text-obsidian py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Testimonials */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.26em] text-cognac font-semibold">
              Verified Client Impressions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium mt-2">
              Worn &amp; Endorsed Across India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-7 border border-[#E6DFD3] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-cognac mb-4">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-cognac" />
                    ))}
                  </div>
                  <p className="text-sm text-obsidian/85 leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-linen">
                  <p className="font-serif text-lg font-semibold text-obsidian">{item.name}</p>
                  <p className="text-xs text-ash">
                    {item.city} • {item.product}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Banner */}
        <div className="rounded-3xl bg-obsidian text-alabaster p-8 sm:p-14 border border-champagne/25 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-cognac/30 blur-3xl" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs uppercase tracking-[0.24em] text-champagne font-semibold">
                AARA Privé Access
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl">
                Unlock Early Drops &amp; 15% Off Your First Tee.
              </h3>
              <p className="text-sm text-ash">
                Receive private invitations to limited 300 GSM heavyweight releases from our Madurai studio.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="lg:col-span-5 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-onyx border border-white/15 rounded-full px-5 py-3.5 text-sm text-alabaster placeholder:text-ash focus:outline-none focus:border-champagne"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-champagne hover:bg-alabaster text-obsidian text-xs uppercase tracking-[0.18em] font-bold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <span>Join</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
