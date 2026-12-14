import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { MEN_TSHIRTS } from '../data/tshirts';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/formatters';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, setCartOpen } = useStore();
  const savedProducts = MEN_TSHIRTS.filter((p) => wishlist.includes(p.id));

  return (
    <section className="bg-alabaster text-obsidian min-h-[75vh] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-[#DFD6C7]">
          <p className="text-xs uppercase tracking-[0.24em] text-cognac font-semibold">Saved Curations</p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-1">Your Wishlist</h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-3xl border border-[#E6DFD3] mt-10">
            <Heart className="w-12 h-12 text-cognac mx-auto mb-3" />
            <h2 className="font-serif text-3xl">No saved T-shirts yet</h2>
            <p className="text-sm text-ash mt-2">Tap the heart icon on any garment to curate your personal wardrobe.</p>
            <Link
              to="/shop"
              className="inline-block mt-6 px-8 py-3.5 rounded-full bg-obsidian text-champagne text-xs uppercase tracking-[0.18em] font-bold"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E6DFD3] flex flex-col justify-between"
              >
                <Link to={`/product/${product.id}`} className="block aspect-[3/4] overflow-hidden bg-linen">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </Link>
                <div className="p-5 space-y-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ash">{product.gsm} GSM • {product.fit}</p>
                    <h3 className="font-serif text-xl font-semibold mt-1">{product.name}</h3>
                    <p className="text-sm font-bold text-cognac mt-1">
                      {formatINR(product.salePrice || product.price)}
                    </p>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => {
                        addToCart(product, 'L', product.colors[0].name, 1);
                        toggleWishlist(product);
                        setCartOpen(true);
                      }}
                      className="flex-1 py-2.5 rounded-full bg-obsidian hover:bg-cognac text-champagne hover:text-alabaster text-[11px] uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      aria-label="Remove"
                      className="p-2.5 rounded-full border border-[#DCD3C4] text-ash hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
