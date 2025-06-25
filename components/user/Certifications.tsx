import { Linking, Pressable, Text, View } from "react-native";
import { SocialLeaderboardIcon } from "@/constants/icons";

interface Props {
  data: {
    certificationName: string;
    certificationUrl: string;
  }[];
}

export default function Certifications({ data }: Props) {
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

        {data.length > 0 ? (
          data.map((certificate) => {
            return (
              <Pressable
                key={certificate.certificationUrl}
                onPress={() => Linking.openURL(certificate.certificationUrl)}
              >
                <Text className="text-lg font-roboto-400 font-normal tracking-tight text-blue-500">
                  {certificate.certificationName}
                </Text>
              </Pressable>
            );
          })
        ) : (
          <Text>N/A</Text>
        )}
      </View>
    </View>
  );
}
