import { CartContext } from "@/context/CartContext";
import { products } from "@/data/products";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { Text, View } from "react-native";

export default function HomeTab() {
  const { totalItems, total } = useContext(CartContext);

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="flex-1 px-6 pt-5">
        <View className="mb-10 flex-row items-center justify-between">
          <View>
            <Text className="text-sm font-medium uppercase tracking-widest text-sky-600">
              MiniStore
            </Text>
            <Text className="mt-2 text-3xl font-bold text-slate-950">
              Compra simple.
            </Text>
            <Text className="text-3xl font-bold text-slate-950">Elegí mejor.</Text>
          </View>
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-sky-600">
            <Text className="text-xl font-bold text-white">M</Text>
          </View>
        </View>

        <View className="mb-8 rounded-3xl bg-sky-600 p-6">
          <Text className="mb-2 text-sm font-medium uppercase tracking-widest text-sky-100">
            Selección destacada
          </Text>
          <Text className="mb-2 text-2xl font-bold text-white">
            Tecnología que acompaña tu día.
          </Text>
          <Text className="text-base leading-6 text-sky-100">
            Descubrí productos elegidos para hacer todo más simple.
          </Text>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-white p-4">
            <Text className="text-2xl font-bold text-slate-900">{products.length}</Text>
            <Text className="mt-1 text-sm text-slate-500">Productos disponibles</Text>
          </View>
          <View className="flex-1 rounded-2xl bg-white p-4">
            <Text className="text-2xl font-bold text-slate-900">{totalItems}</Text>
            <Text className="mt-1 text-sm text-slate-500">Items en tu carrito</Text>
          </View>
        </View>

        <View className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
          <Text className="text-sm text-slate-500">Total de tu compra</Text>
          <Text className="mt-1 text-2xl font-bold text-slate-900">${total.toFixed(2)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
