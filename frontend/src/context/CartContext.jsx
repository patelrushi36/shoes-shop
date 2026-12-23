import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
const GUEST_CART_KEY = 'shoes_shop_guest_cart';

function computeCartTotals(items) {
  const valid = items.filter((item) => item.product);
  const totalItems = valid.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = Number(
    valid.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2)
  );
  return { items: valid, totalItems, totalPrice };
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], totalItems: 0, totalPrice: 0 });
  const [loading, setLoading] = useState(false);

  const loadGuestCart = useCallback(() => {
    const saved = localStorage.getItem(GUEST_CART_KEY);
    const items = saved ? JSON.parse(saved) : [];
    setCart(computeCartTotals(items));
  }, []);

  const fetchCart = useCallback(async () => {
    if (!user) {
      loadGuestCart();
      return;
    }
    setLoading(true);
    try {
      const data = await apiRequest('/cart');
      setCart(data);
    } catch {
      setCart({ items: [], totalItems: 0, totalPrice: 0 });
    } finally {
      setLoading(false);
    }
  }, [user, loadGuestCart]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (product, size, quantity = 1) => {
    if (!user) {
      const saved = localStorage.getItem(GUEST_CART_KEY);
      const items = saved ? JSON.parse(saved) : [];
      const existing = items.find(
        (i) => i.product._id === product._id && i.size === Number(size)
      );
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, product.stock || 99);
      } else {
        items.push({
          _id: `${product._id}-${size}`,
          product,
          size: Number(size),
          quantity,
        });
      }
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
      setCart(computeCartTotals(items));
      return;
    }

    const data = await apiRequest('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId: product._id, size: Number(size), quantity }),
    });
    setCart(data);
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    if (!user) {
      const saved = localStorage.getItem(GUEST_CART_KEY);
      const items = saved ? JSON.parse(saved) : [];
      const updated = items.map((item) =>
        item._id === itemId ? { ...item, quantity } : item
      );
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(updated));
      setCart(computeCartTotals(updated));
      return;
    }

    const data = await apiRequest(`/cart/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
    setCart(data);
  };

  const removeFromCart = async (itemId) => {
    if (!user) {
      const saved = localStorage.getItem(GUEST_CART_KEY);
      const items = saved ? JSON.parse(saved) : [];
      const updated = items.filter((item) => item._id !== itemId);
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(updated));
      setCart(computeCartTotals(updated));
      return;
    }

    const data = await apiRequest(`/cart/${itemId}`, { method: 'DELETE' });
    setCart(data);
  };

  const checkout = async () => {
    if (!user) {
      const orderSummary = {
        orderId: `ORD-${Date.now().toString().slice(-6)}`,
        totalItems: cart.totalItems,
        totalPrice: cart.totalPrice,
      };
      localStorage.removeItem(GUEST_CART_KEY);
      setCart({ items: [], totalItems: 0, totalPrice: 0 });
      return {
        message: 'Order placed successfully! Thank you for shopping with StrideHub.',
        orderSummary,
      };
    }

    const data = await apiRequest('/cart/checkout', { method: 'POST' });
    setCart({ items: [], totalItems: 0, totalPrice: 0 });
    return data;
  };

  return (
    <CartContext.Provider
      value={{ cart, loading, addToCart, updateQuantity, removeFromCart, checkout, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
