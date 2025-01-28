import { ReactNode } from "react";
import { Text, View } from "react-native";

interface Props {
  title: string;
  description: string;
  TitleRightComponent?: ReactNode;
}

export default function SectionTitle({
  title,
  description,
  TitleRightComponent,
}: Props) {
  return (
    <View className="gap-2">
      <View className="justify-between flex-row items-center">
        <Text className="text-2xl font-bold font-roboto-700">{title}</Text>

        {TitleRightComponent ? TitleRightComponent : null}
      </View>
      <Text className="text-[#979797] text-base font-roboto-400 tracking-wide">
        {description}
      </Text>
    </View>
  );
}
