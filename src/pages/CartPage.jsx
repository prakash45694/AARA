import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function CartPage() {
  const {
    cart,
    updateQty,
    removeItem,
    subtotal,
    discount,
    shipping,
    total,
    couponApplied,
    applyCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');

  return (
    <section className="bg-alabaster text-obsidian min-h-[75vh] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#DFD6C7] flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cognac font-semibold">Your Bag</p>
            <h1 className="font-serif text-4xl sm:text-5xl mt-1">Shopping Cart</h1>
          </div>
          <Link to="/shop" className="text-xs uppercase tracking-[0.18em] text-cognac font-semibold hover:underline">
            Continue Shopping →
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-3xl border border-[#E6DFD3] mt-10">
            <ShoppingBag className="w-12 h-12 text-cognac mx-auto mb-3" />
            <h2 className="font-serif text-3xl">Your shopping bag is empty</h2>
            <p className="text-sm text-ash mt-2">Discover our heavyweight 300 GSM and Supima men&apos;s tees.</p>
            <Link
              to="/shop"
              className="inline-block mt-6 px-8 py-3.5 rounded-full bg-obsidian text-champagne text-xs uppercase tracking-[0.18em] font-bold"
            >
              Explore Men&apos;s Tees
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="bg-white rounded-2xl p-5 border border-[#E6DFD3] flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-28 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-serif text-2xl text-obsidian hover:text-cognac transition"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-ash mt-1">
                      Size: <strong className="text-obsidian">{item.size}</strong> • Color:{' '}
                      <strong className="text-obsidian">{item.color}</strong>
                    </p>
                    <p className="text-sm font-bold text-cognac mt-2">{formatINR(item.price)} each</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 border border-[#DCD3C4] rounded-full px-3 py-1.5">
                      <button onClick={() => updateQty(item.key, -1)} className="cursor-pointer">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.key, 1)} className="cursor-pointer">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-base font-bold w-24 text-right">
                      {formatINR(item.price * item.qty)}
                    </p>
                    <button
                      onClick={() => removeItem(item.key)}
                      className="text-ash hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-obsidian text-alabaster rounded-3xl p-7 border border-champagne/25 space-y-6 sticky top-28">
                <h2 className="font-serif text-2xl text-champagne">Order Summary</h2>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    applyCoupon(couponInput);
                  }}
                  className="flex gap-2"
                >
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-champagne absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Code: AARA15"
                      className="w-full bg-onyx border border-white/15 rounded-full pl-9 pr-3 py-2.5 text-xs text-alabaster placeholder:text-ash focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full border border-champagne text-champagne hover:bg-champagne hover:text-obsidian text-xs uppercase font-bold transition cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-ash">
                    <span>Subtotal</span>
                    <span className="text-alabaster">{formatINR(subtotal)}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-champagne">
                      <span>Discount (AARA15)</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-ash">
                    <span>Delivery Charge</span>
                    <span className="text-alabaster">
                      {shipping === 0 ? 'Complimentary' : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-4 border-t border-white/10">
                    <span>Total Amount</span>
                    <span className="text-champagne">{formatINR(total)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="w-full py-4 rounded-full bg-champagne hover:bg-alabaster text-obsidian text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 transition"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
