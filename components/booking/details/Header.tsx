import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { ArrowBackIcon, QRCodeIcon } from "@/constants/icons";

interface Props {
  title: string;
}

export default function Header({ title }: Props) {
  const handleBack = () => {
    router.back();
  };

  return (
    <View className="gap-4">
      <View className="flex-row justify-between items-center">
        <Pressable onPress={handleBack} className="px-1.5">
          <ArrowBackIcon />
        </Pressable>

        {/* <View className="flex-row gap-4 items-center">
          <Text className="text-sm font-medium font-roboto-500">Check-in</Text>
          <QRCodeIcon />
        </View> */}
      </View>
      <Text className="text-[32px] font-bold font-roboto-700">{title}</Text>
    </View>
  );
}
