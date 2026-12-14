import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, Tag, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQty,
    removeItem,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingRemaining,
    couponApplied,
    applyCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const progress = Math.min(100, (subtotal / 1999) * 100);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    applyCoupon(couponInput);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-obsidian border-l border-champagne/20 text-alabaster flex flex-col"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-champagne" />
                <h3 className="font-serif text-2xl">Your Shopping Bag</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 text-ash hover:text-alabaster cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3.5 bg-onyx border-b border-white/10">
              <p className="text-xs text-alabaster/90 mb-2">
                {freeShippingRemaining === 0 && subtotal > 0 ? (
                  <span className="text-champagne font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Complimentary Express Delivery Unlocked!
                  </span>
                ) : (
                  <>
                    Add <strong className="text-champagne">{formatINR(freeShippingRemaining)}</strong> more
                    for Free Express Shipping
                  </>
                )}
              </p>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-cognac to-champagne transition-all duration-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-cognac/60 mb-3" />
                  <p className="font-serif text-2xl text-alabaster">Your bag is empty</p>
                  <p className="text-xs text-ash mt-1 max-w-xs">
                    Explore our 300 GSM heavyweight and mercerized Supima men&apos;s tees.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 p-3.5 rounded-2xl bg-onyx border border-white/10"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={() => setCartOpen(false)}
                            className="font-serif text-base text-alabaster hover:text-champagne leading-snug"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => removeItem(item.key)}
                            className="text-ash hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-ash mt-0.5">
                          Size {item.size} • {item.color}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 border border-white/15 rounded-full px-2 py-0.5">
                          <button
                            onClick={() => updateQty(item.key, -1)}
                            className="p-1 text-ash hover:text-champagne cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.key, 1)}
                            className="p-1 text-ash hover:text-champagne cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-champagne">
                          {formatINR(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-onyx border-t border-white/10 space-y-4">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-champagne absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Promo code: AARA15"
                      className="w-full bg-obsidian border border-white/15 rounded-full pl-9 pr-3 py-2 text-xs text-alabaster placeholder:text-ash focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full border border-champagne/50 text-champagne hover:bg-champagne hover:text-obsidian text-xs uppercase tracking-wider font-semibold transition cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-ash">
                    <span>Subtotal</span>
                    <span className="text-alabaster">{formatINR(subtotal)}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-champagne">
                      <span>Discount (AARA15 - 15%)</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-ash">
                    <span>Shipping</span>
                    <span className="text-alabaster">
                      {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-alabaster pt-2 border-t border-white/10">
                    <span>Total (INR)</span>
                    <span className="text-champagne">{formatINR(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="py-3 rounded-full border border-white/20 hover:border-champagne text-center text-xs uppercase tracking-[0.16em] font-semibold transition"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="py-3 rounded-full bg-gradient-to-r from-champagne to-[#C49A60] text-obsidian text-center text-xs uppercase tracking-[0.16em] font-bold hover:brightness-110 transition"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
