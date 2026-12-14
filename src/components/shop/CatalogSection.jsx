import { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown, SearchX } from 'lucide-react';
import ProductCard from './ProductCard';

export default function CatalogSection({
  products,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onQuickView,
}) {
  const [selectedFit, setSelectedFit] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [sortBy, setSortBy] = useState('featured');

  const categories = ['All', 'Heavyweight', 'Supima Essentials', 'Oversized', 'Atelier Polos'];
  const fits = ['All', 'Oversized', 'Boxy', 'Tailored', 'Relaxed'];
  const sizes = ['All', 'S', 'M', 'L', 'XL', 'XXL'];

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (selectedFit !== 'All') {
      list = list.filter((p) => p.fit === selectedFit);
    }
    if (selectedSize !== 'All') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }
    list = list.filter((p) => (p.salePrice || p.price) <= maxPrice);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fit.toLowerCase().includes(q) ||
          String(p.gsm).includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    } else if (sortBy === 'gsm-desc') {
      list.sort((a, b) => b.gsm - a.gsm);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [products, activeCategory, selectedFit, selectedSize, maxPrice, searchQuery, sortBy]);

  return (
    <section id="catalog" className="bg-alabaster text-obsidian py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFD6C7]">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-cognac font-semibold">
              Men&apos;s T-Shirt Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-obsidian mt-2">
              Curated Everyday Luxury
            </h2>
          </div>
          <p className="text-sm text-ash max-w-md">
            Hover over any garment to preview secondary drape angles and quick-add your size in a single tap.
          </p>
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="py-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold transition cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-obsidian text-champagne shadow-md'
                      : 'bg-linen text-obsidian/80 hover:bg-[#E2D9CB]'
                  }`}
                >
                  {cat === 'All' ? 'All Tees' : cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-white border border-[#DFD6C7] rounded-full px-3.5 py-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-cognac" />
                <span className="text-[11px] uppercase tracking-wider text-ash">Fit:</span>
                <select
                  value={selectedFit}
                  onChange={(e) => setSelectedFit(e.target.value)}
                  className="text-xs font-semibold text-obsidian bg-transparent focus:outline-none cursor-pointer"
                >
                  {fits.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 bg-white border border-[#DFD6C7] rounded-full px-3.5 py-2">
                <span className="text-[11px] uppercase tracking-wider text-ash">Size:</span>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="text-xs font-semibold text-obsidian bg-transparent focus:outline-none cursor-pointer"
                >
                  {sizes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 bg-white border border-[#DFD6C7] rounded-full px-3.5 py-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-cognac" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-semibold text-obsidian bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="gsm-desc">Heaviest GSM First</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Max Price Range Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs uppercase tracking-[0.18em] text-ash">
              Showing <strong className="text-obsidian">{filtered.length}</strong> Luxury Men&apos;s T-Shirts
              {searchQuery && (
                <> for &ldquo;<span className="text-cognac font-semibold">{searchQuery}</span>&rdquo;</>
              )}
            </p>
            <div className="flex items-center gap-3 text-xs text-ash">
              <span>Max Price: <strong className="text-obsidian">₹{maxPrice.toLocaleString('en-IN')}</strong></span>
              <input
                type="range"
                min={1800}
                max={4000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-cognac cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-[#E6DFD3]">
            <SearchX className="w-10 h-10 text-cognac mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-obsidian">No matching T-shirts found</h3>
            <p className="text-sm text-ash mt-1">Try resetting your category, size, fit, or price filter.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSelectedFit('All');
                setSelectedSize('All');
                setMaxPrice(4000);
                setSearchQuery('');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-obsidian text-champagne text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
