import { Image, ImageSourcePropType, Text, View } from "react-native";

interface Props {
  backgroundImage: ImageSourcePropType;
  title: string;
  description: string;
  darkOverlay: boolean;
}

export default function Tab({
  backgroundImage,
  title,
  description,
  darkOverlay,
}: Props) {
  return (
    <View className="relative h-full">
      <Image
        source={backgroundImage}
        className="absolute inset-0 -z-20 h-full w-full max-w-full object-cover"
        alt={title}
      />
      <View
        className={`absolute inset-0 -z-10 h-full w-full ${darkOverlay ? "bg-black/30" : "bg-black/20"}`}
      />

      <View className="px-4 pt-[155px]">
        <Text className="mb-4 text-4xl font-bold leading-[44px] text-white font-roboto-700">
          {title}
        </Text>
        <Text className="text-lg leading-7 text-white font-roboto-400">
          {description}
        </Text>
      </View>
    </View>
  );
}
