import { Text, View } from "react-native";
import Avatar from "@/components/common/Avatar";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

interface Props {}

export default function Header({}: Props) {
  return (
    <View className="flex-row justify-between items-center">
      <Avatar source={DummyProfileImage} size={32} />
      <Text className="text-center text-base font-roboto-700 font-bold">
        October 2024
      </Text>
      <View />
    </View>
  );
}
