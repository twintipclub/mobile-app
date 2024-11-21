import { ReactNode } from "react";
import { Text, View } from "react-native";

interface Props {
  title: string;
  children: ReactNode;
}

export default function SectionContainer({ title, children }: Props) {
  return (
    <View className="gap-4">
      <Text className="text-lg font-bold font-roboto-700 leading-[21px]">
        {title}
      </Text>

      <View className="bg-white rounded-xl">{children}</View>
    </View>
  );
}
