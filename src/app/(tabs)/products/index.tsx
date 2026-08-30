import ProductCard from "@/components/ProductCard";
import { CartContext } from "@/context/CartContext";
import { products } from "@/data/products";
import { router } from "expo-router";
import { useContext } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProductsScreen = () => {
  const { cart, addProduct, total, totalItems } = useContext(CartContext);
  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <FlatList
        className="px-5"
        contentContainerClassName="pb-6"
        data={products}
        numColumns={2}
        columnWrapperClassName="gap-4"
        ListHeaderComponent={
          <View className="pb-6 pt-5">
            <Text className="text-3xl font-bold text-slate-950">Productos</Text>
            <Text className="mt-2 text-base text-slate-500">
              Elegí tus favoritos y descubrí algo nuevo.
            </Text>
            <View className="mt-5 flex-row items-center justify-between rounded-2xl bg-white px-4 py-3">
              <Text className="text-sm text-slate-500">Tu carrito</Text>
              <Text className="text-sm font-bold text-sky-600">
                {totalItems} items · ${total.toFixed(2)}
              </Text>
            </View>
          </View>
        }
        keyExtractor={(product) => product.id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => router.push(`/products/${item.id}`)} />
        )}
      />
    </SafeAreaView>
  );
};

export default ProductsScreen;
