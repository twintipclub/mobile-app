import React from "react";
import { View } from "react-native";
import HomeSection from "@/components/home/HomeSection";
import TipCard from "@/components/home/HomeSection/TipCard";
import { ClockIcon, WeatherIcon } from "@/constants/icons";

export const GoodToKnow = () => {
  return (
    <HomeSection
      title={"Good to know"}
      subtitle={`information about this weekend`}
    >
      <View className={`rounded-xl bg-white p-4`}>
        <TipCard
          icon={<ClockIcon />}
          title={"Slopes Status"}
          subtitle={"All slopes open"}
        />
        <View className="h-px bg-gray-300" style={{ marginVertical: 12 }} />
        <TipCard
          icon={<WeatherIcon />}
          title={"Weather on Saturday"}
          subtitle={"2 C and partly cloudy"}
        />
      </View>
    </HomeSection>
  );
};
