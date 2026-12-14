import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import AaraLogo from '../common/AaraLogo';

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-champagne/20 text-alabaster pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
        <div className="md:col-span-4 space-y-5">
          <AaraLogo className="h-16" showTagline />
          <p className="text-sm text-ash max-w-sm leading-relaxed">
            Your Style. Your Identity. Dedicated exclusively to luxury men&apos;s T-shirts—engineered
            from heavyweight combed Supima and garment-dyed cottons.
          </p>
        </div>

        <div className="md:col-span-2 space-y-3 text-sm">
          <h4 className="text-xs uppercase tracking-[0.22em] text-champagne font-semibold mb-4">
            Shop Tees
          </h4>
          <ul className="space-y-2.5 text-ash">
            <li><Link to="/shop?category=Heavyweight" className="hover:text-champagne transition">300 GSM Heavyweight</Link></li>
            <li><Link to="/shop?category=Supima%20Essentials" className="hover:text-champagne transition">Supima Essentials</Link></li>
            <li><Link to="/shop?category=Oversized" className="hover:text-champagne transition">Oversized Street</Link></li>
            <li><Link to="/shop?category=Atelier%20Polos" className="hover:text-champagne transition">Atelier Knit Polos</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3 text-sm">
          <h4 className="text-xs uppercase tracking-[0.22em] text-champagne font-semibold mb-4">
            Client Care
          </h4>
          <ul className="space-y-2.5 text-ash">
            <li><Link to="/about" className="hover:text-champagne transition">About AARA</Link></li>
            <li><Link to="/contact" className="hover:text-champagne transition">Contact Studio</Link></li>
            <li><Link to="/cart" className="hover:text-champagne transition">Shopping Bag</Link></li>
            <li><Link to="/wishlist" className="hover:text-champagne transition">Saved Wishlist</Link></li>
            <li><Link to="/login" className="hover:text-champagne transition">Member Login</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <h4 className="text-xs uppercase tracking-[0.22em] text-champagne font-semibold mb-4">
            Flagship Studio
          </h4>
          <p className="flex items-start gap-3 text-ash leading-relaxed">
            <MapPin className="w-4 h-4 text-champagne shrink-0 mt-1" />
            <span>
              3/380, Subhashini Nagar, Surveyor Colony,
              <br />
              K. Pudhur, Madurai – 625007, Tamil Nadu, India.
            </span>
          </p>
          <p className="flex items-center gap-3 text-ash">
            <Phone className="w-4 h-4 text-champagne shrink-0" />
            <a href="tel:8838019595" className="hover:text-champagne transition">
              +91 88380 19595
            </a>
          </p>
          <p className="flex items-center gap-3 text-ash">
            <Mail className="w-4 h-4 text-champagne shrink-0" />
            <span>concierge@aaraclothings.in</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ash">
        <p>© {new Date().getFullYear()} AARA CLOTHINGS. All rights reserved.</p>
        <p className="tracking-[0.16em] uppercase text-champagne/80">
          YOUR STYLE. YOUR IDENTITY.
        </p>
      </div>
    </footer>
  );
}
