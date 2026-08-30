import { Product } from "@/data/products";
import { Pressable, Text, View } from "react-native";

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable onPress={onPress}>
      <View>
        <Text>{product.name}</Text>
        <Text>${product.price.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
}
