import { ReactNode } from "react";
import { Text, View } from "react-native";

interface Props {
  title: string;
  children: ReactNode;
}

export default function SectionContainerWithTitle({ title, children }: Props) {
  return (
    <View className="gap-4">
      <Text className="text-lg font-roboto-700 font-bold leading-[21px]">
        {title}
      </Text>
      {children}
    </View>
  );
}
