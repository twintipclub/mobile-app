import React from "react";
import { View } from "react-native";
import HomeSection from "@/components/home/HomeSection";
import LinkItem from "@/components/home/LinkItem";
import { PhoneNumberIcon } from "@/constants/icons";

export const Support = () => {
  return (
    <HomeSection
      title={"Do you need Support"}
      subtitle={`Contact us we can help you with any inqueries`}
    >
      <View className={`gap-4 bg-white p-4`}>
        <LinkItem icon={<PhoneNumberIcon />} title={"Contact us for Support"} />
      </View>
    </HomeSection>
  );
};
