import { MEN_TSHIRTS } from '../data/tshirts';

/**
 * Phase 1: Reads from local MEN_TSHIRTS dataset.
 * Phase 2: Replace body with fetch(`${API_CONFIG.BASE_URL}/products`) from Spring Boot.
 */
export const productService = {
  async getAllProducts() {
    return Promise.resolve(MEN_TSHIRTS);
  },

  async getProductById(id) {
    const found = MEN_TSHIRTS.find((item) => item.id === id) || null;
    return Promise.resolve(found);
  },

  async getRelatedProducts(category, excludeId) {
    const related = MEN_TSHIRTS.filter(
      (item) => item.id !== excludeId && (item.category === category || true)
    ).slice(0, 4);
    return Promise.resolve(related);
  },
};
