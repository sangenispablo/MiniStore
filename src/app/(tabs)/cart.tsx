import { CartContext } from "@/context/CartContext";
import { useContext } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CartScreen = () => {
  const {
    cart,
    addProduct,
    decreaseProduct,
    removeProduct,
    clearCart,
    total,
    totalItems,
  } = useContext(CartContext);

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <FlatList
        className="px-5"
        contentContainerClassName="pb-8"
        data={cart}
        keyExtractor={(item) => item.product.id.toString()}
        ListHeaderComponent={
          <View className="pb-5 pt-5">
            <View className="flex-row items-end justify-between">
              <View>
                <Text className="text-3xl font-bold text-slate-950">Mi carrito</Text>
                <Text className="mt-2 text-base text-slate-500">{totalItems} productos seleccionados</Text>
              </View>
              {cart.length > 0 && (
                <Pressable onPress={clearCart}>
                  <Text className="text-sm font-semibold text-rose-500">Vaciar</Text>
                </Pressable>
              )}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View className="items-center rounded-3xl bg-white px-6 py-12">
            <View className="mb-5 h-20 w-20 items-center justify-center rounded-full bg-sky-50">
              <Text className="text-3xl">+</Text>
            </View>
            <Text className="text-xl font-bold text-slate-950">Tu carrito está vacío</Text>
            <Text className="mt-2 text-center text-base leading-6 text-slate-500">
              Agregá productos para verlos acá.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View className="mb-3 rounded-2xl bg-white p-4">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-3">
                <Text className="text-base font-bold text-slate-900">{item.product.name}</Text>
                <Text className="mt-1 text-sm text-slate-500">${item.product.price.toFixed(2)} c/u</Text>
              </View>
              <Text className="text-lg font-bold text-slate-900">
                ${(item.product.price * item.quantity).toFixed(2)}
              </Text>
            </View>
            <View className="mt-4 flex-row items-center justify-between">
              <Pressable onPress={() => removeProduct(item.product)}>
                <Text className="text-sm font-semibold text-rose-500">Eliminar</Text>
              </Pressable>
              <View className="flex-row items-center gap-3">
                <Pressable
                  className="h-9 w-9 items-center justify-center rounded-xl bg-slate-100"
                  onPress={() => decreaseProduct(item.product)}
                >
                  <Text className="text-xl text-slate-700">−</Text>
                </Pressable>
                <Text className="min-w-5 text-center text-base font-bold text-slate-900">{item.quantity}</Text>
                <Pressable
                  className="h-9 w-9 items-center justify-center rounded-xl bg-sky-600"
                  onPress={() => addProduct(item.product)}
                >
                  <Text className="text-xl text-white">+</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={
          cart.length > 0 ? (
            <View className="mt-3 rounded-3xl bg-slate-950 p-5">
              <View className="flex-row items-center justify-between">
                <Text className="text-base text-slate-300">Total</Text>
                <Text className="text-2xl font-bold text-white">${total.toFixed(2)}</Text>
              </View>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default CartScreen;
