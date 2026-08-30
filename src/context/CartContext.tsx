import { Product } from "@/data/products";
import { createContext, ReactNode, useState } from "react";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addProduct: (product: Product) => void;
  decreaseProduct: (product: Product) => void;
  removeProduct: (product: Product) => void;
  clearCart: () => void;
  total: number;
  totalItems: number;
};

export const CartContext = createContext<CartContextType>({
  cart: [],
  addProduct: () => {},
  decreaseProduct: () => {},
  removeProduct: () => {},
  clearCart: () => {},
  total: 0,
  totalItems: 0,
});

type CartProviderProps = {
  children: ReactNode;
};

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addProduct = (product: Product) => {
    setCart((current) => {
      const existingItem = current.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...current,
        {
          product,
          quantity: 1,
        },
      ];
    });
  };

  const decreaseProduct = (product: Product) => {
    setCart((current) =>
      current.flatMap((item) => {
        if (item.product.id !== product.id) {
          return [item];
        }

        if (item.quantity > 1) {
          return [{ ...item, quantity: item.quantity - 1 }];
        }

        return [];
      }),
    );
  };

  const removeProduct = (product: Product) => {
    setCart((current) =>
      current.filter((item) => item.product.id !== product.id),
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addProduct,
        decreaseProduct,
        removeProduct,
        clearCart,
        total,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
