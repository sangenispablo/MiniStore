import { Product } from "@/data/products";
import { Pressable, Text, View } from "react-native";

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({ product, onPress }: ProductCardProps) {
  const initials = product.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <Pressable
      className="mb-4 flex-1 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm active:opacity-80"
      onPress={onPress}
    >
      <View className="h-32 items-center justify-center bg-sky-50">
        <Text className="text-3xl font-bold tracking-widest text-sky-600">
          {initials}
        </Text>
      </View>
      <View className="gap-2 p-4">
        <Text className="text-base font-semibold leading-5 text-slate-900">
          {product.name}
        </Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </Text>
          <View className="h-8 w-8 items-center justify-center rounded-full bg-sky-600">
            <Text className="text-lg font-medium text-white">+</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
