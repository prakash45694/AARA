import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MEN_TSHIRTS } from '../data/tshirts';
import CatalogSection from '../components/shop/CatalogSection';
import QuickViewModal from '../components/shop/QuickViewModal';

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('search');
    if (cat) setActiveCategory(cat);
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  return (
    <>
      <section className="bg-obsidian border-b border-white/10 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              AARA Men&apos;s T-Shirt Archive
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-alabaster mt-2">
              All Men&apos;s Luxury T-Shirts
            </h1>
          </div>
          <p className="text-sm text-ash max-w-md">
            Filter by GSM fabric weight, silhouette fit, size, and price. Every garment ships with a 7-day easy exchange guarantee.
          </p>
        </div>
      </section>

      <CatalogSection
        products={MEN_TSHIRTS}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onQuickView={setQuickViewProduct}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
