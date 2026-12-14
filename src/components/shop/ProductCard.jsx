import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, Star } from 'lucide-react';
import { formatINR, getDiscountPercent } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [hovered, setHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const saved = wishlist.includes(product.id);
  const discount = getDiscountPercent(product.price, product.salePrice);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E6DFD3] hover:border-cognac/50 hover:shadow-[0_20px_50px_rgba(18,14,10,0.09)] transition-all duration-500"
    >
      {/* Image Container with Dual-Image Swap & ASOS Quick-Size Hover Bar */}
      <div className="relative aspect-[3/4] overflow-hidden bg-linen">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-obsidian/85 backdrop-blur-sm text-[10px] uppercase tracking-[0.16em] font-semibold text-champagne">
            {product.tag}
          </span>
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-md bg-cognac text-[10px] uppercase tracking-[0.14em] font-bold text-alabaster w-fit">
              -{discount}%
            </span>
          )}
        </div>

        {/* Top Right Actions: Wishlist & Quick View */}
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2">
          <button
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition cursor-pointer ${
              saved
                ? 'bg-cognac text-alabaster'
                : 'bg-white/85 text-obsidian hover:bg-obsidian hover:text-champagne'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label="Quick view product"
              className="w-9 h-9 rounded-full bg-white/85 text-obsidian hover:bg-obsidian hover:text-champagne flex items-center justify-center backdrop-blur-md transition cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* ASOS Men Signature Quick-Add Size Drawer on Hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-obsidian/92 backdrop-blur-md rounded-xl p-3 border border-champagne/25">
          <p className="text-[10px] uppercase tracking-[0.2em] text-champagne text-center mb-2 font-semibold">
            Quick Add Size
          </p>
          <div className="flex items-center justify-center gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => addToCart(product, size, selectedColor.name, 1)}
                className="flex-1 py-1.5 rounded-md border border-white/15 hover:border-champagne hover:bg-champagne hover:text-obsidian text-alabaster text-[11px] font-semibold transition cursor-pointer"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between text-obsidian">
        <div>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-ash">
            <span>{product.fit} Fit • {product.gsm} GSM</span>
            <span className="inline-flex items-center gap-1 text-obsidian font-semibold">
              <Star className="w-3 h-3 fill-cognac text-cognac" /> {product.rating}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="block font-serif text-xl font-semibold text-obsidian mt-1.5 leading-snug hover:text-cognac transition"
          >
            {product.name}
          </Link>
          <p className="text-xs text-ash mt-0.5">{product.subtitle}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-linen flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-obsidian">
              {formatINR(product.salePrice || product.price)}
            </span>
            {product.salePrice && (
              <span className="text-xs text-ash line-through">{formatINR(product.price)}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => (
              <button
                key={c.name}
                title={c.name}
                onClick={() => setSelectedColor(c)}
                style={{ backgroundColor: c.hex }}
                className={`w-4 h-4 rounded-full border transition cursor-pointer ${
                  selectedColor.name === c.name
                    ? 'ring-2 ring-offset-1 ring-cognac border-white'
                    : 'border-black/20 hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
