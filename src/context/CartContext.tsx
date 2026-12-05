import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProductPrice, ProductItem, WeightOption } from '../data/products';
import { calculateSampleShipping } from '../utils/formatters';

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  weight: WeightOption;
  unitPrice: number;
  quantity: number;
}

export interface DemoOrderRecord {
  orderId: string;
  createdAt: string;
  customer: {
    fullName: string;
    mobile: string;
    email: string;
    house: string;
    street: string;
    city: string;
    state: string;
    pinCode: string;
  };
  paymentMethod: 'cod_demo' | 'upi_demo' | 'online_demo';
  paymentLabel: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: ProductItem, weight?: WeightOption, quantity?: number, openOnAdd?: boolean) => void;
  removeItem: (productId: string, weight: WeightOption) => void;
  updateQuantity: (productId: string, weight: WeightOption, quantity: number) => void;
  updateVariant: (product: ProductItem, oldWeight: WeightOption, newWeight: WeightOption) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  lastDemoOrder: DemoOrderRecord | null;
  saveDemoOrder: (order: DemoOrderRecord) => void;
}

const CART_STORAGE_KEY = 'slk_demo_cart_v1';
const ORDER_STORAGE_KEY = 'slk_demo_last_order_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage parsing errors
    }
    return [];
  });

  const [lastDemoOrder, setLastDemoOrder] = useState<DemoOrderRecord | null>(() => {
    try {
      const saved = localStorage.getItem(ORDER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as DemoOrderRecord) : null;
    } catch {
      return null;
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const saveDemoOrder = (order: DemoOrderRecord) => {
    setLastDemoOrder(order);
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage write errors
    }
  };

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const addItem = (
    product: ProductItem,
    weight?: WeightOption,
    quantity = 1,
    openOnAdd = true
  ) => {
    const selectedWeight = weight ?? product.defaultWeight;
    const unitPrice = getProductPrice(product, selectedWeight);
    const qtyToAdd = Math.max(1, quantity);

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.weight === selectedWeight
      );

      if (existingIdx > -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + qtyToAdd } : item
        );
      }

      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          weight: selectedWeight,
          unitPrice,
          quantity: qtyToAdd,
        },
      ];
    });

    if (openOnAdd) {
      setIsDrawerOpen(true);
    }
  };

  const removeItem = (productId: string, weight: WeightOption) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.weight === weight))
    );
  };

  const updateQuantity = (productId: string, weight: WeightOption, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, weight);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.weight === weight
          ? { ...item, quantity: Math.min(99, quantity) }
          : item
      )
    );
  };

  const updateVariant = (
    product: ProductItem,
    oldWeight: WeightOption,
    newWeight: WeightOption
  ) => {
    if (oldWeight === newWeight) return;
    const newPrice = getProductPrice(product, newWeight);

    setItems((prev) => {
      const currentItem = prev.find(
        (item) => item.productId === product.id && item.weight === oldWeight
      );
      if (!currentItem) return prev;

      const targetExists = prev.find(
        (item) => item.productId === product.id && item.weight === newWeight
      );

      if (targetExists) {
        return prev
          .filter((item) => !(item.productId === product.id && item.weight === oldWeight))
          .map((item) =>
            item.productId === product.id && item.weight === newWeight
              ? { ...item, quantity: item.quantity + currentItem.quantity }
              : item
          );
      }

      return prev.map((item) =>
        item.productId === product.id && item.weight === oldWeight
          ? { ...item, weight: newWeight, unitPrice: newPrice }
          : item
      );
    });
  };

  const clearCart = () => setItems([]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const shipping = useMemo(() => calculateSampleShipping(subtotal), [subtotal]);
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQuantity,
        updateVariant,
        clearCart,
        itemCount,
        subtotal,
        shipping,
        total,
        lastDemoOrder,
        saveDemoOrder,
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
