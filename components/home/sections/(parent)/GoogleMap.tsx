import React from "react";
import { Image, View } from "react-native";
import HomeSection from "@/components/home/HomeSection";
import LinkItem from "@/components/home/LinkItem";
import { TEMPORARLYMAP } from "@/constants/assets";
import { PhoneNumberIcon } from "@/constants/icons";

export const GoogleMap = () => {
  return (
    <HomeSection
      title={"Where to find us"}
      subtitle={`Directions to the Fareya Mzaar ski resort slopes`}
    >
      <View className={`gap-4 bg-white p-4`}>
        <Image
          className={`rounded-2xl`}
          source={{ uri: TEMPORARLYMAP }}
          resizeMode={"stretch"}
          height={329}
        />
        <LinkItem
          icon={<PhoneNumberIcon />}
          title={"Contact us for directions"}
        />
      </View>
    </HomeSection>
  );
};
