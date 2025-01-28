import { Text, View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import { NoAccountIcon, PhonePrimaryIcon } from "@/constants/icons";

interface Props {}

export default function EmptyStudents({}: Props) {
  return (
    <View className="grow items-center justify-center gap-[18px] overflow-hidden">
      <View className="gap-6 items-center">
        <NoAccountIcon />
        <Text className="text-[32px] font-bold font-roboto-700 text-center">
          No students with that name
        </Text>
      </View>

      <View className="p-4 gap-4 bg-white rounded-xl">
        <Text className="text-base font-roboto-400">
          Try a different way of writing the name or looking by the last name
        </Text>
        <Text className="text-lg font-bold font-roboto-700 tracking-wide">
          Still no record
        </Text>
        <ArrowPressable
          text="Contact us"
          Icon={<PhonePrimaryIcon />}
          onPress={() => {}}
          className="p-0"
        />
      </View>
    </View>
  );
}
