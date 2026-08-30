import ProductCard from "@/components/ProductCard";
import { CartContext } from "@/context/CartContext";
import { products } from "@/data/products";
import { router } from "expo-router";
import { useContext } from "react";
import { FlatList, Text } from "react-native";

const ProductsScreen = () => {
  const { cart, addProduct, total, totalItems } = useContext(CartContext);
  return (
    <FlatList
      data={products}
      ListHeaderComponent={() => (
        <Text>
          Cantidad en el carrito: {totalItems} - Total: ${total.toFixed(2)}
        </Text>
      )}
      keyExtractor={(product) => product.id.toString()}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() => router.push(`/products/${item.id}`)}
        />
      )}
    />
  );
};

export default ProductsScreen;
