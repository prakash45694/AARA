import { useState } from 'react';
import { MapPin, Phone, Clock, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Inquiry Sent', 'Our Madurai studio concierge will contact you shortly');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="bg-alabaster text-obsidian py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#DFD6C7]">
          <p className="text-xs uppercase tracking-[0.26em] text-cognac font-semibold">Client Concierge</p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-2">Connect With AARA CLOTHINGS</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
          {/* Business Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-obsidian text-alabaster rounded-3xl p-8 border border-champagne/25 space-y-6">
              <h2 className="font-serif text-3xl text-champagne">Madurai Flagship Studio</h2>

              <div className="flex items-start gap-4 text-sm">
                <MapPin className="w-5 h-5 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Address</p>
                  <p className="text-ash mt-1 leading-relaxed">
                    3/380, Subhashini Nagar,<br />
                    Surveyor Colony, K. Pudhur,<br />
                    Madurai – 625007, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-sm">
                <Phone className="w-5 h-5 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Phone</p>
                  <a href="tel:8838019595" className="text-alabaster hover:text-champagne mt-1 block">
                    +91 88380 19595
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 text-sm">
                <Clock className="w-5 h-5 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-champagne font-semibold">Studio Hours</p>
                  <p className="text-ash mt-1">Monday – Saturday: 10:00 AM – 8:00 PM IST</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Ready Container */}
            <div className="rounded-3xl overflow-hidden border border-[#DFD6C7] h-64 bg-linen">
              <iframe
                title="AARA CLOTHINGS Madurai Location"
                src="https://www.google.com/maps?q=Surveyor+Colony,+K.+Pudhur,+Madurai,+Tamil+Nadu+625007&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#E6DFD3] space-y-5"
          >
            <h2 className="font-serif text-3xl text-obsidian">Send a Message</h2>
            <p className="text-sm text-ash">
              Sizing consultation, bulk corporate orders, or styling advice—our team responds within 24 hours.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Your Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Phone Number *</label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 88380 19595"
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Email Address *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Message *</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us how we can assist you..."
                className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-obsidian hover:bg-cognac text-champagne hover:text-alabaster text-xs uppercase tracking-[0.2em] font-bold inline-flex items-center gap-2 transition cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
