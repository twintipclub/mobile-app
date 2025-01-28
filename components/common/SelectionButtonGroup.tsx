import React from "react";
import { View } from "react-native";
import { cn } from "@/lib/cn";
import SelectionButton, {
  SelectionButtonClassNames,
  SelectionButtonItemType,
} from "./SelectionButton";

interface Props<FormValues> extends SelectionButtonClassNames {
  items: SelectionButtonItemType[];
  name: NestedKeyOf<FormValues>;
  containerClassName?: string;
}

export default function SelectionButtonGroup<FormValues>({
  items,
  name,
  containerClassName,
  ...props
}: Props<FormValues>) {
  return (
    <View className={cn("flex-row gap-2", containerClassName)}>
      {items.map((item, index) => (
        <SelectionButton<FormValues>
          key={`${index}-${item.value}`}
          name={name}
          item={item}
          {...props}
        />
      ))}
    </View>
  );
}
