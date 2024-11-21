import React from "react";
import { FlatList, View } from "react-native";
import HomeSection from "@/components/home/HomeSection";
import ClassCard from "@/components/home/HomeSection/ClassCard";
import { classImage } from "@/constants/assets";

export const OurClasses = () => {
  return (
    <HomeSection title={"Our Classes"} subtitle={"What we offer at twin tip"}>
      <FlatList
        data={[1, 2, 3]}
        renderItem={() => (
          <ClassCard
            image={classImage}
            title={"Alpine Ski sessions"}
            subtitle={
              "An alpine ski session is an exhilarating downhill experience, perfect for navigating slopes and enjoying snowy mountain scenery."
            }
          />
        )}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => <View className="w-4" />} // Horizontal space between items
        showsHorizontalScrollIndicator={false}
      />
    </HomeSection>
  );
};
