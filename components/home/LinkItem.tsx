import React from "react";
import { Pressable, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

interface LinkItemProps {
  icon?: React.ReactNode;
  title: string;
  onPress?: () => void;
}

const LinkItem: React.FC<LinkItemProps> = ({
  icon,
  title,
  onPress = () => {},
}) => {
  return (
    <Pressable
      onPress={onPress}
      className={`flex flex-row items-center justify-start gap-4`}
    >
      {icon && <View>{icon}</View>}
      <Text
        className={`flex-1 text-lg font-roboto-500 font-medium tracking-tight text-black`}
      >
        {title}
      </Text>
      <View>
        <FontAwesome name={"chevron-right"} />
      </View>
    </Pressable>
  );
};

export default LinkItem;
