import { router } from "expo-router";
import { FlatList, Text, View } from "react-native";
import { TeacherCertificate } from "@/lib/mappers/teacher/mapTeacherCertificatesResponseToCertificates";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getTeacherCertificates } from "@/services/teacher/getTeacherCertificates";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import { CorrectIcon, UploadWhiteIcon } from "@/constants/icons";

const renderCertification = ({ item }: { item: TeacherCertificate }) => (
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
  const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(["certificates"], () =>
    user?.id ? getTeacherCertificates({ id: user.id }) : Promise.resolve([]),
  );

  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  const handleGoToUploadCertificate = () => {
    router.push({
      pathname: "/user/certifications/upload",
    });
  };

  return (
    <ScreenContainer className="gap-4">
      <TitleHeader title="Certifications" />

      {data && data.length === 0 ? (
        <NoData text="No certifications found" />
      ) : (
        <FlatList
          data={data}
          renderItem={renderCertification}
          contentContainerStyle={{ gap: 16 }}
        />
      )}

      <View className="gap-4">
        <View className="-mx-4 h-px w-[calc(100%+32px)] bg-[#C4C4C4]" />
        <Button
          onPress={handleGoToUploadCertificate}
          mode="contained"
          Icon={<UploadWhiteIcon />}
          containerClassName="bg-primary-500"
        >
          Upload new certificate
        </Button>
      </View>
    </ScreenContainer>
  );
}

// const CERTIFICATIONS = [
//   {
//     title: "Ski certificate name",
//     organization: "Organization name",
//     date: "12/12/2024",
//     status: "verified",
//   },
//   {
//     title: "Ski certificate name",
//     organization: "Organization name",
//     date: "12/12/2024",
//     status: "pending-review",
//   },
// ];
