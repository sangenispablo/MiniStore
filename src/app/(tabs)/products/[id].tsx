import { CartContext } from "@/context/CartContext";
import { products } from "@/data/products";
import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProducDetailScreen = () => {
  const { cart, addProduct } = useContext(CartContext);
  const { id } = useLocalSearchParams();
  const product = products.find((product) => product.id === Number(id));
  const cartItem = cart.find((item) => item.product.id === product?.id);
  const quantityInCart = cartItem?.quantity ?? 0;
  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-slate-50 px-6">
        <Text className="text-2xl font-bold text-slate-950">Producto inexistente</Text>
        <Pressable className="mt-6 rounded-xl bg-sky-600 px-6 py-3" onPress={() => router.back()}>
          <Text className="font-semibold text-white">Volver</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <ScrollView contentContainerClassName="px-6 pb-8">
        <Pressable className="mb-6 mt-3 self-start" onPress={() => router.back()}>
          <Text className="text-base font-semibold text-sky-600">‹ Volver</Text>
        </Pressable>
        <View className="h-64 items-center justify-center rounded-3xl bg-sky-100">
          <Text className="text-6xl font-bold tracking-widest text-sky-600">
            {product.name.slice(0, 2).toUpperCase()}
          </Text>
        </View>
        <Text className="mt-7 text-3xl font-bold text-slate-950">{product.name}</Text>
        <Text className="mt-3 text-3xl font-bold text-sky-600">${product.price.toFixed(2)}</Text>
        <Text className="mt-5 text-base leading-6 text-slate-500">
          Un producto seleccionado para acompañarte todos los días, con la calidad que esperás.
        </Text>
        <View className="mt-8 flex-row items-center justify-between rounded-2xl bg-white p-4">
          <Text className="text-sm text-slate-500">En tu carrito</Text>
          <Text className="text-lg font-bold text-slate-900">{quantityInCart}</Text>
        </View>
        <Pressable
          className="mt-4 items-center rounded-2xl bg-sky-600 py-4 active:bg-sky-700"
          onPress={() => addProduct(product)}
        >
          <Text className="text-base font-bold text-white">Agregar al carrito</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProducDetailScreen;
