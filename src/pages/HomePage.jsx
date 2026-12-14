import { useState } from 'react';
import { MEN_TSHIRTS } from '../data/tshirts';
import HeroSection from '../components/home/HeroSection';
import KineticMarquee from '../components/home/KineticMarquee';
import CatalogSection from '../components/shop/CatalogSection';
import FabricCraftSection from '../components/home/FabricCraftSection';
import TestimonialsNewsletter from '../components/home/TestimonialsNewsletter';
import QuickViewModal from '../components/shop/QuickViewModal';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <HeroSection
        featuredProduct={MEN_TSHIRTS[0]}
        onQuickInspect={setQuickViewProduct}
      />
      <KineticMarquee />
      <CatalogSection
        products={MEN_TSHIRTS}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onQuickView={setQuickViewProduct}
      />
      <FabricCraftSection />
      <TestimonialsNewsletter />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
