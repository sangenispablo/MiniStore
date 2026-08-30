import { CartContext } from "@/context/CartContext";
import { products } from "@/data/products";
import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { Button, Pressable, Text, View } from "react-native";

const ProducDetailScreen = () => {
  const { cart, addProduct } = useContext(CartContext);
  const { id } = useLocalSearchParams();
  const product = products.find((product) => product.id === Number(id));
  const cartItem = cart.find((item) => item.product.id === product?.id);
  const quantityInCart = cartItem?.quantity ?? 0;
  if (!product) {
    return (
      <View>
        <Text>Producto inexistente</Text>
        <Pressable onPress={() => router.back()}>
          <Text>Volver</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View>
      <Text>ProducDetailScreen {id}</Text>
      <Text>{product.name}</Text>
      <Text>Cantidad en el carrito: {quantityInCart}</Text>
      <Button title="Agregar" onPress={() => addProduct(product)} />
      <Pressable onPress={() => router.back()}>
        <Text>Volver</Text>
      </Pressable>
    </View>
  );
};

export default ProducDetailScreen;
