import { Text, View } from "react-native";
import { SocialLeaderboardIcon } from "@/constants/icons";

interface Props {}

export default function Certifications({}: Props) {
  return (
    <View className={`flex flex-row items-start justify-start gap-4 p-4`}>
      <View>
        <SocialLeaderboardIcon />
      </View>
      <View className={`flex items-start justify-start`}>
        <Text
          className={`text-lg font-roboto-500 font-medium tracking-tight text-black`}
        >
          Certifications
        </Text>
        <Text
          className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
        >
          Certificate 1
        </Text>
        <Text
          className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
        >
          Certificate 2
        </Text>
        <Text
          className={`text-lg font-roboto-400 font-normal tracking-tight text-black`}
        >
          Certificate 3
        </Text>
      </View>
    </View>
  );
}
