import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileTab() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      <View className="flex-1 px-6 pt-5">
        <Text className="text-3xl font-bold text-slate-950">Mi perfil</Text>
        <Text className="mt-2 text-base text-slate-500">
          Tu espacio personal en MiniStore.
        </Text>
        <View className="mt-8 items-center rounded-3xl bg-white px-6 py-12">
          <View className="mb-5 h-20 w-20 items-center justify-center rounded-full bg-sky-50">
            <Text className="text-3xl font-bold text-sky-600">M</Text>
          </View>
          <Text className="text-xl font-bold text-slate-950">Perfil en preparación</Text>
          <Text className="mt-2 text-center text-base leading-6 text-slate-500">
            Pronto vas a poder personalizar tu experiencia.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
