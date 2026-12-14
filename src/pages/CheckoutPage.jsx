import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function CheckoutPage() {
  const { cart, subtotal, discount, shipping, total, clearCart, showToast } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: 'Madurai',
    state: 'Tamil Nadu',
    pincode: '',
    paymentMethod: 'UPI',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      showToast('Invalid Mobile Number', 'Enter a valid 10-digit Indian mobile number');
      return;
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      showToast('Invalid PIN Code', 'Enter a valid 6-digit Indian PIN code');
      return;
    }

    const simulatedOrderId = `AARA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({ id: simulatedOrderId, total, ...form });
    clearCart();
    showToast('Simulated Order Recorded', `Reference ${simulatedOrderId}`);
  };

  if (orderPlaced) {
    return (
      <section className="bg-alabaster text-obsidian min-h-[75vh] py-20 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-10 border border-[#E6DFD3] text-center space-y-5">
          <CheckCircle2 className="w-14 h-14 text-cognac mx-auto" />
          <p className="text-xs uppercase tracking-[0.22em] text-cognac font-bold">
            Frontend Checkout Simulation Complete
          </p>
          <h1 className="font-serif text-4xl">Thank You, {orderPlaced.fullName}</h1>
          <p className="text-sm text-ash">
            Simulated Reference ID: <strong className="text-obsidian">{orderPlaced.id}</strong>
            <br />
            Order Total: <strong className="text-obsidian">{formatINR(orderPlaced.total)}</strong> ({orderPlaced.paymentMethod})
          </p>
          <p className="text-xs bg-linen p-3.5 rounded-xl text-obsidian/80">
            Note: No real payment was charged. Live payment processing &amp; MySQL order storage will activate in Phase 2 (Java Spring Boot).
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3.5 rounded-full bg-obsidian text-champagne text-xs uppercase tracking-[0.18em] font-bold"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-alabaster text-obsidian py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#DFD6C7]">
          <p className="text-xs uppercase tracking-[0.24em] text-cognac font-semibold">Simulated Checkout</p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-1">Delivery &amp; Payment</h1>
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-linen border border-cognac/30 flex items-center gap-3 text-xs text-obsidian">
          <ShieldAlert className="w-5 h-5 text-cognac shrink-0" />
          <span>
            <strong>Phase 1 Frontend Preview:</strong> This is a simulated checkout experience. No real payment is collected until our Spring Boot backend integration.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-8">
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-[#E6DFD3] space-y-5">
            <h2 className="font-serif text-2xl">Customer &amp; Shipping Information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Full Name *</label>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Prakash S"
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Mobile Number *</label>
                <input
                  required
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Email Address *</label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">Delivery Address *</label>
              <textarea
                required
                rows={3}
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="House No, Street, Colony, Landmark"
                className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">City *</label>
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">State *</label>
                <input
                  required
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">PIN Code *</label>
                <input
                  required
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="625007"
                  className="w-full rounded-xl border border-[#DCD3C4] px-4 py-3 text-sm focus:outline-none focus:border-cognac"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-linen">
              <h3 className="font-serif text-xl mb-3">Payment Method (Simulated)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['UPI', 'Card', 'Cash on Delivery'].map((method) => (
                  <button
                    type="button"
                    key={method}
                    onClick={() => setForm({ ...form, paymentMethod: method })}
                    className={`py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider border transition cursor-pointer ${
                      form.paymentMethod === method
                        ? 'bg-obsidian text-champagne border-obsidian'
                        : 'bg-alabaster text-obsidian border-[#DCD3C4]'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-obsidian text-alabaster rounded-3xl p-7 border border-champagne/25 space-y-5 sticky top-28">
              <h2 className="font-serif text-2xl text-champagne">Order Summary ({cart.length})</h2>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.key} className="flex justify-between text-xs border-b border-white/10 pb-2.5">
                    <div>
                      <p className="font-medium text-alabaster">{item.name}</p>
                      <p className="text-ash">Size {item.size} • {item.color} × {item.qty}</p>
                    </div>
                    <span className="font-bold text-champagne">{formatINR(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm pt-2">
                <div className="flex justify-between text-ash">
                  <span>Subtotal</span>
                  <span className="text-alabaster">{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-champagne">
                    <span>Promo Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-ash">
                  <span>Shipping</span>
                  <span className="text-alabaster">{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-white/10">
                  <span>Final Total</span>
                  <span className="text-champagne">{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full py-4 rounded-full bg-champagne hover:bg-alabaster disabled:opacity-40 text-obsidian text-xs uppercase tracking-[0.2em] font-bold transition cursor-pointer"
              >
                Place Simulated Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
