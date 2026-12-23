import { type Product } from '@/features/products/types/product.types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPriceHuf: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        if (product.stockQuantity <= 0) return;

        set((state) => {
          const existingIndex = state.items.findIndex((i) => i.product.id === product.id);

          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            const currentQty = updatedItems[existingIndex].quantity;
            const newQty = Math.min(currentQty + quantity, product.stockQuantity);
            updatedItems[existingIndex] = { ...updatedItems[existingIndex], quantity: newQty };
            return { items: updatedItems };
          }

          const safeQty = Math.min(quantity, product.stockQuantity);
          return { items: [...state.items, { product, quantity: safeQty }] };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items
            .map((item) => {
              if (item.product.id !== productId) return item;
              const safeQty = Math.min(Math.max(1, quantity), item.product.stockQuantity);
              return { ...item, quantity: safeQty };
            })
            .filter((item) => item.quantity > 0),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalPriceHuf: () => {
        return get().items.reduce((sum, item) => sum + item.product.priceHuf * item.quantity, 0);
      },
    }),
    {
      name: 'motoparts-cart-storage', // localStorage kulcs
    },
  ),
);
