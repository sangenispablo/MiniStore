import { CartContext } from "@/context/CartContext";
import { useContext } from "react";
import { Button, FlatList, Text, View } from "react-native";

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
    <FlatList
      data={cart}
      keyExtractor={(item) => item.product.id.toString()}
      ListHeaderComponent={
        <View>
          <Text>
            Mi carrito ({totalItems}) - Total: ${total.toFixed(2)}
          </Text>
          <Button title="Vaciar carrito" onPress={clearCart} />
        </View>
      }
      renderItem={({ item }) => (
        <View>
          <Text>
            {item.product.name} - ${item.product.price} (Cantidad: {item.quantity})
          </Text>
          <Button title="-" onPress={() => decreaseProduct(item.product)} />
          <Button title="+" onPress={() => addProduct(item.product)} />
          <Button
            title="Eliminar"
            onPress={() => removeProduct(item.product)}
          />
        </View>
      )}
    />
  );
};

export default CartScreen;
