import { CartProvider } from "@/context/CartContext";
import { Slot } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <CartProvider>
      <Slot />
    </CartProvider>
  );
}
