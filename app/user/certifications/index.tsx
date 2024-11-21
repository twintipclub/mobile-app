import { router } from "expo-router";
import { FlatList, Text, View } from "react-native";
import { Button } from "react-native-paper";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import { CorrectIcon, UploadWhiteIcon } from "@/constants/icons";

const renderCertification = ({
  item,
}: {
  item: (typeof CERTIFICATIONS)[0];
}) => (
  <View className="p-4 bg-white rounded-xl gap-4">
    <View className="gap-1">
      <Text className="text-lg font-bold font-roboto-700 leading-[21px]">
        {item.title}
      </Text>
      <Text className="text-[#666262] font-medium font-roboto-500 leading-[16.4px]">
        {item.organization}
      </Text>
    </View>

    <Text className="text-sm font-medium font-roboto-500 leading-[16.4px] text-[#666262]">
      Earned on {item.date}
    </Text>

    <Divider />

    <View className="flex-row justify-between">
      <Text className="capitalize text-sm font-medium font-roboto-500 tracking-wide">
        {item.status.replaceAll("-", " ")}
      </Text>
      <CorrectIcon />
    </View>
  </View>
);

interface Props {}

export default function Certifications({}: Props) {
  const handleGoToUploadCertificate = () => {
    router.push({
      pathname: "/user/certifications/upload",
    });
  };

  return (
    <ScreenContainer className="gap-4">
      <TitleHeader title="Certifications" />

      <FlatList
        data={CERTIFICATIONS}
        renderItem={renderCertification}
        contentContainerStyle={{ gap: 16 }}
      />

      <View className="gap-4">
        <View className="-mx-4 h-px w-[calc(100%+32px)] bg-[#C4C4C4]" />
        <View className="relative">
          <Button
            mode="contained"
            contentStyle={{ height: 56 }}
            theme={{ roundness: 100 }}
            onPress={handleGoToUploadCertificate}
          >
            Upload new certificate
          </Button>

          <View className="absolute left-9 top-1/2 -translate-y-1/2">
            <UploadWhiteIcon />
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

const CERTIFICATIONS = [
  {
    title: "Ski certificate name",
    organization: "Organization name",
    date: "12/12/2024",
    status: "verified",
  },
  {
    title: "Ski certificate name",
    organization: "Organization name",
    date: "12/12/2024",
    status: "pending-review",
  },
];
