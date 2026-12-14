import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Check, Truck, Shield } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, toggleWishlist, wishlist, setCartOpen } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedColor, setSelectedColor] = useState(null);

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product || !selectedColor) return null;
  const saved = wishlist.includes(product.id);

  const handleAdd = (openBag = false) => {
    addToCart(product, selectedSize, selectedColor.name, 1);
    onClose();
    if (openBag) setCartOpen(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-alabaster text-obsidian rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-obsidian/80 text-alabaster hover:bg-cognac flex items-center justify-center cursor-pointer transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="md:col-span-6 bg-linen relative flex flex-col">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-80 md:h-[460px] object-cover"
            />
            <div className="p-3 flex gap-2 bg-white/80">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-20 rounded-lg overflow-hidden border-2 cursor-pointer transition ${
                    activeImage === i ? 'border-cognac' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cognac font-bold">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.gsm} GSM</span>
              </div>

              <h3 className="font-serif text-3xl font-semibold text-obsidian leading-tight">
                {product.name}
              </h3>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-obsidian">
                  {formatINR(product.salePrice || product.price)}
                </span>
                {product.salePrice && (
                  <span className="text-sm text-ash line-through">{formatINR(product.price)}</span>
                )}
              </div>

              <p className="text-sm text-ash leading-relaxed">{product.description}</p>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-2">
                  Color: <span className="text-cognac">{selectedColor.name}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      style={{ backgroundColor: c.hex }}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
                        selectedColor.name === c.name
                          ? 'ring-2 ring-cognac ring-offset-2 border-white'
                          : 'border-black/15'
                      }`}
                    >
                      {selectedColor.name === c.name && (
                        <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-2">Select Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[46px] py-2 px-3 rounded-lg text-xs font-bold border transition cursor-pointer ${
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
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5DDD0] space-y-3">
              <div className="flex gap-2.5">
                <button
                  onClick={() => handleAdd(true)}
                  className="flex-1 py-3.5 px-5 rounded-full bg-obsidian hover:bg-cognac text-champagne hover:text-alabaster text-xs uppercase tracking-[0.18em] font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Save to wishlist"
                  className={`px-4 rounded-full border transition cursor-pointer ${
                    saved
                      ? 'bg-cognac text-alabaster border-cognac'
                      : 'border-[#D4CBB8] hover:border-obsidian text-obsidian'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="block text-center text-xs uppercase tracking-[0.16em] text-cognac font-semibold hover:underline pt-1"
              >
                View Full Product Details →
              </Link>
              <div className="flex items-center justify-between text-[11px] text-ash pt-1">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-cognac" /> Free Express Shipping ≥ ₹1,999
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-cognac" /> 7-Day Easy Exchange
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
