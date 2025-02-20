import { ReactNode } from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";

interface Props {
  title: string;
  description: string;
  TitleRightComponent?: ReactNode;
  className?: string;
}

export default function SectionTitle({
  title,
  description,
  TitleRightComponent,
  className,
}: Props) {
  return (
    <View className={cn("gap-2", className)}>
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
