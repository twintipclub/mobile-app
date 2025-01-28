import { Pressable, Text, View } from "react-native";
import { ArrowBackIcon } from "@/constants/icons";

export default function Header({ handleBack }: { handleBack: () => void }) {
  return (
    <View className="px-4 pt-[55px] pb-4 gap-4 bg-white">
      <View className="flex-row justify-between">
        <Pressable onPress={handleBack}>
          <ArrowBackIcon />
        </Pressable>
        <Text className="text-base font-bold font-roboto-700">
          Student List
        </Text>
        <View />
      </View>
    </View>
  );
}
