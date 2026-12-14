import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aara_demo_cart') || '[]');
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aara_demo_wishlist') || '[]');
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aara_demo_user') || 'null');
    } catch {
      return null;
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  useEffect(() => {
    localStorage.setItem('aara_demo_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aara_demo_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('aara_demo_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aara_demo_user');
    }
  }, [user]);

  const showToast = (message, detail = '') => {
    setToast({ message, detail, id: Date.now() });
    setTimeout(() => {
      setToast((curr) => (curr && Date.now() - curr.id >= 2700 ? null : curr));
    }, 2800);
  };

  const addToCart = (product, size = 'L', colorName = null, qty = 1) => {
    const color = colorName || product.colors[0].name;
    const key = `${product.id}-${size}-${color}`;

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.salePrice || product.price,
          originalPrice: product.price,
          image: product.images[0],
          size,
          color,
          qty,
        },
      ];
    });
    showToast('Added to Bag', `${product.name} • Size ${size}`);
  };

  const updateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setCouponApplied(false);
    setCouponCode('');
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast('Removed from Saved', product.name);
        return prev.filter((id) => id !== product.id);
      }
      showToast('Saved to Wishlist', product.name);
      return [...prev, product.id];
    });
  };

  const applyCoupon = (code) => {
    if (code.trim().toUpperCase() === 'AARA15') {
      setCouponCode('AARA15');
      setCouponApplied(true);
      showToast('Coupon AARA15 Applied', '15% off unlocked on your bag');
      return true;
    }
    showToast('Invalid Code', 'Use code AARA15 for 15% off');
    return false;
  };

  const loginDemoUser = (email, name = 'AARA Member') => {
    setUser({ email, name, role: 'CUSTOMER' });
    showToast('Welcome Back', `Signed in as ${name}`);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('aara_jwt_token');
    showToast('Signed Out', 'See you again soon');
  };

  const metrics = useMemo(() => {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const discount = couponApplied ? Math.round(subtotal * 0.15) : 0;
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || discountedSubtotal >= 1999 ? 0 : 99;
    const freeShippingRemaining = Math.max(0, 1999 - discountedSubtotal);
    const total = discountedSubtotal + shipping;
    return {
      count,
      subtotal,
      discount,
      shipping,
      total,
      freeShippingRemaining,
    };
  }, [cart, couponApplied]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        cartOpen,
        setCartOpen,
        toast,
        couponCode,
        couponApplied,
        applyCoupon,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        toggleWishlist,
        loginDemoUser,
        logoutUser,
        showToast,
        ...metrics,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
