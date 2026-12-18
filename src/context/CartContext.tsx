import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, type Product } from '../config/products';
import type { CartLineItem } from '../utils/whatsapp';

interface CartContextValue {
  items: CartLineItem[];
  isOpen: boolean;
  totalQuantity: number;
  estimatedTotal: number;
  estimatedOriginalTotal: number;
  totalSavings: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'kong_posh_selection_v1';

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartLineItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      // Reconcile stored product details against the live catalog so updated prices take effect
      return parsed
        .map((entry: CartLineItem) => {
          const fresh = PRODUCTS.find((p) => p.id === entry?.product?.id);
          if (!fresh || typeof entry?.quantity !== 'number' || entry.quantity <= 0) return null;
          return { product: fresh, quantity: entry.quantity };
        })
        .filter((entry): entry is CartLineItem => entry !== null);
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [items]);

  const addItem = (product: Product, quantity = 1) => {
    if (quantity <= 0) return;
    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.product.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          product,
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.product.id === productId ? { ...entry, quantity } : entry,
      ),
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const clearCart = () => setItems([]);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const estimatedTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  );

  const estimatedOriginalTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.product.originalPrice ?? item.product.price) * item.quantity,
        0,
      ),
    [items],
  );

  const totalSavings = Math.max(0, estimatedOriginalTotal - estimatedTotal);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalQuantity,
        estimatedTotal,
        estimatedOriginalTotal,
        totalSavings,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
