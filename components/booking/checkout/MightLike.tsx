import React from "react";
import { ScrollView, Text, View } from "react-native";
import AnotherPurchaseCard from "@/components/booking/checkout/AnotherPurchaseCard";
import { DownHillIcon } from "@/constants/icons";

const MightLike = () => {
  return (
    <View>
      <Text className="text-black text-xl font-roboto-700 tracking-tight mb-4">
        You might like
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="flex flex-row items-center justify-center gap-4 ">
          <AnotherPurchaseCard
            title={"Renting Ski Equipement"}
            price={100}
            onPress={() => {}}
            icon={<DownHillIcon />}
          />
          <AnotherPurchaseCard
            title={"Snowboarding short lesson"}
            price={50}
            onPress={() => {}}
            icon={<DownHillIcon />}
          />
          <AnotherPurchaseCard
            title={"Renting Ski Equipement"}
            price={100}
            onPress={() => {}}
            icon={<DownHillIcon />}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default MightLike;
