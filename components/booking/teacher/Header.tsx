import { Text, View } from "react-native";
import { Dayjs } from "dayjs";
import Avatar from "@/components/common/Avatar";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

interface Props {
  date: Dayjs;
}

export default function Header({ date }: Props) {
  return (
    <View className="flex-row justify-between items-center">
      <Avatar source={DummyProfileImage} size={32} />
      <Text className="text-center text-base font-roboto-700 font-bold">
        {date.format("MMMM YYYY")}
      </Text>
      <View />
    </View>
  );
}
