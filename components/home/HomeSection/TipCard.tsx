import React from "react";
import { Text, View } from "react-native";

interface StatusCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const TipCard: React.FC<StatusCardProps> = ({ icon, title, subtitle }) => {
  return (
    <View className={`flex flex-row items-center justify-start gap-4`}>
      <View>{icon}</View>
      <View>
        <Text
          className={`mb-1.5 text-lg font-roboto-700 font-bold tracking-tight text-black`}
        >
          {title}
        </Text>
        <Text
          className={`text-[16px] font-roboto-400 tracking-tight text-black`}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
};

export default TipCard;
