import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X, Sparkles } from 'lucide-react';
import AaraLogo from '../common/AaraLogo';
import { useStore } from '../../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop Tees', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { count, wishlist, user, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
    setSearchOpen(false);
    setMobileMenu(false);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-onyx border-b border-white/10 text-[11px] tracking-[0.18em] uppercase text-alabaster/80 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="hidden md:inline text-ash">MADURAI FLAGSHIP • MEN&apos;S T-SHIRT ATELIER</span>
          <p className="mx-auto md:mx-0 flex items-center gap-2 font-medium text-champagne">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FREE EXPRESS DELIVERY ABOVE ₹1,999 • USE CODE AARA15</span>
          </p>
          <a href="tel:8838019595" className="hidden md:inline text-ash hover:text-champagne transition">
            +91 88380 19595
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-obsidian/92 backdrop-blur-xl border-b border-champagne/20 shadow-[0_10px_40px_rgba(0,0,0,0.6)]'
            : 'bg-obsidian/70 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Trigger + Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 text-alabaster hover:text-champagne cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="focus:outline-none">
              <AaraLogo className="h-12" showTagline />
            </Link>
          </div>

          {/* Center: Multi-Page Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-xs uppercase tracking-[0.18em] font-medium py-2 transition-colors ${
                    isActive ? 'text-champagne' : 'text-alabaster/75 hover:text-alabaster'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-gradient-to-r from-cognac via-champagne to-cognac"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Interactive Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search T-shirts"
              className="p-2 text-alabaster/80 hover:text-champagne transition cursor-pointer"
            >
              <Search className="w-5 h-5 stroke-[1.6]" />
            </button>

            <Link
              to="/login"
              aria-label="Account"
              title={user ? `Signed in as ${user.name}` : 'Sign In'}
              className="p-2 text-alabaster/80 hover:text-champagne transition relative"
            >
              <User className="w-5 h-5 stroke-[1.6]" />
              {user && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-champagne" />
              )}
            </Link>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-alabaster/80 hover:text-champagne transition"
            >
              <Heart className="w-5 h-5 stroke-[1.6]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-cognac text-[10px] font-bold flex items-center justify-center text-alabaster">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping bag"
              className="group flex items-center gap-2.5 bg-gradient-to-r from-cognac to-[#955532] hover:from-champagne hover:to-[#C59C62] text-alabaster hover:text-obsidian px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 cursor-pointer shadow-lg shadow-cognac/20"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
              <span className="hidden sm:inline">Bag</span>
              <span className="w-5 h-5 rounded-full bg-obsidian/40 group-hover:bg-obsidian/15 flex items-center justify-center text-[11px] font-bold">
                {count}
              </span>
            </button>
          </div>
        </div>

        {/* Animated Search Bar Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.form
              onSubmit={handleSearchSubmit}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 bg-onyx"
            >
              <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
                <Search className="w-5 h-5 text-champagne shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search men's luxury T-shirts (e.g., 300 GSM, Oversized, Supima, Cognac, Polo)..."
                  className="w-full bg-transparent text-sm text-alabaster placeholder:text-ash focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-full bg-champagne text-obsidian text-xs uppercase tracking-wider font-bold cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1 text-ash hover:text-alabaster cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenu(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 h-full bg-obsidian border-r border-champagne/20 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <AaraLogo className="h-10" />
                  <button onClick={() => setMobileMenu(false)} className="text-ash hover:text-alabaster">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="mt-6 flex flex-col gap-2">
                  {[
                    ...NAV_LINKS,
                    { label: 'Shopping Cart', to: '/cart' },
                    { label: 'Wishlist', to: '/wishlist' },
                    { label: 'Account / Login', to: '/login' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenu(false)}
                      className="text-left py-3 px-3 rounded-lg text-sm uppercase tracking-[0.18em] text-alabaster/85 hover:bg-cognac/20 hover:text-champagne transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="text-xs text-ash space-y-1 border-t border-white/10 pt-5">
                <p className="text-champagne font-semibold tracking-widest uppercase">Madurai Flagship</p>
                <p>3/380, Subhashini Nagar, K. Pudhur</p>
                <p>Madurai – 625007 • +91 88380 19595</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
