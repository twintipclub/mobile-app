import { FlatList, View } from "react-native";
import HomeSection from "@/components/home/HomeSection";
import ClassCard from "@/components/home/HomeSection/ClassCard";
import FreestyleClassImage from "@/assets/images/greg-rosenke.jpg";
import AlpineClassImage from "@/assets/images/skii.png";

export const OurClasses = () => {
  return (
    <HomeSection title="Our Classes" subtitle="What we offer at twin tip">
      <FlatList
        data={CLASSES}
        renderItem={({ item }) => (
          <ClassCard
            image={item.image}
            title={item.name}
            subtitle={item.description}
          />
        )}
        horizontal
        keyExtractor={(item, index) => index.toString() + item.name}
        ItemSeparatorComponent={() => <View className="w-4" />} // Horizontal space between items
        showsHorizontalScrollIndicator={false}
      />
    </HomeSection>
  );
};

const CLASSES = [
  {
    name: "Alpine Ski sessions",
    description:
      "An alpine ski session is an exhilarating downhill experience, perfect for navigating slopes and enjoying snowy mountain scenery.",
    image: AlpineClassImage,
  },
  {
    name: "Freestyle Ski sessions",
    description:
      "A freestyle ski session is all about performing jumps, tricks, and aerial moves on specially designed slopes or terrain parks.",
    image: FreestyleClassImage,
  },
];
