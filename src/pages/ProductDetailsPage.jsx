import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Check, Truck, Shield, Star, ArrowLeft, Minus, Plus } from 'lucide-react';
import { MEN_TSHIRTS } from '../data/tshirts';
import { formatINR, getDiscountPercent } from '../utils/formatters';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/shop/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist, setCartOpen } = useStore();

  const product = MEN_TSHIRTS.find((p) => p.id === id) || MEN_TSHIRTS[0];
  const related = MEN_TSHIRTS.filter((p) => p.id !== product.id).slice(0, 4);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes.includes('L') ? 'L' : product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActiveImg(0);
    setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
    setSelectedColor(product.colors[0]);
    setQty(1);
  }, [product]);

  const saved = wishlist.includes(product.id);
  const discount = getDiscountPercent(product.price, product.salePrice);

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor.name, qty);
    navigate('/checkout');
  };

  return (
    <div className="bg-alabaster text-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ash hover:text-cognac font-semibold mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Men&apos;s Tees
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-linen border border-[#E5DDD0]">
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                    activeImg === idx ? 'border-cognac' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Preview" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-cognac font-bold">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.fit} Fit</span>
                <span>•</span>
                <span>{product.gsm} GSM</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-obsidian mt-2 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-3 text-xs text-ash">
                <span className="inline-flex items-center gap-1 font-bold text-obsidian">
                  <Star className="w-4 h-4 fill-cognac text-cognac" /> {product.rating}
                </span>
                <span>({product.reviews} Verified Reviews)</span>
                <span className="text-emerald-700 font-semibold">• In Stock ({product.stock} left)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 pb-6 border-b border-[#DFD6C7]">
              <span className="text-3xl font-bold text-obsidian">
                {formatINR(product.salePrice || product.price)}
              </span>
              {product.salePrice && (
                <>
                  <span className="text-base text-ash line-through">{formatINR(product.price)}</span>
                  <span className="px-2.5 py-1 rounded-md bg-cognac text-alabaster text-xs font-bold">
                    SAVE {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-ash leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            <div>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-2.5">
                Color: <span className="text-cognac">{selectedColor.name}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
                      selectedColor.name === c.name
                        ? 'ring-2 ring-cognac ring-offset-2 border-white'
                        : 'border-black/20'
                    }`}
                  >
                    {selectedColor.name === c.name && <Check className="w-4 h-4 text-white drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-2.5">Select Size</p>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[54px] py-2.5 px-4 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      selectedSize === size
                        ? 'bg-obsidian text-champagne border-obsidian'
                        : 'bg-white text-obsidian border-[#DCD3C4] hover:border-obsidian'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-3 bg-white border border-[#DCD3C4] rounded-full px-4 py-3">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="cursor-pointer">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold w-6 text-center">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="cursor-pointer">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(product, selectedSize, selectedColor.name, qty);
                  setCartOpen(true);
                }}
                className="flex-1 min-w-[180px] py-3.5 px-6 rounded-full bg-obsidian hover:bg-cognac text-champagne hover:text-alabaster text-xs uppercase tracking-[0.18em] font-bold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>

              <button
                onClick={handleBuyNow}
                className="py-3.5 px-6 rounded-full bg-champagne hover:bg-obsidian text-obsidian hover:text-champagne text-xs uppercase tracking-[0.18em] font-bold transition cursor-pointer"
              >
                Buy Now
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={`p-3.5 rounded-full border transition cursor-pointer ${
                  saved
                    ? 'bg-cognac text-alabaster border-cognac'
                    : 'bg-white border-[#DCD3C4] hover:border-obsidian text-obsidian'
                }`}
              >
                <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Care & Delivery Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#DFD6C7] text-xs">
              <div className="p-4 rounded-2xl bg-white border border-[#E6DFD3] space-y-1.5">
                <p className="font-bold uppercase tracking-wider text-obsidian flex items-center gap-2">
                  <Truck className="w-4 h-4 text-cognac" /> Shipping &amp; Returns
                </p>
                <p className="text-ash">Free express pan-India delivery above ₹1,999. 7-day easy size exchange.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#E6DFD3] space-y-1.5">
                <p className="font-bold uppercase tracking-wider text-obsidian flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cognac" /> Garment Care
                </p>
                <p className="text-ash">{product.care?.join(' • ')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24 pt-14 border-t border-[#DFD6C7]">
          <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mb-8">
            Complete Your Rotation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
