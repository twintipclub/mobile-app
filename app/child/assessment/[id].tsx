import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { Formik } from "formik";
import QuestionsRadioGroups from "@/components/child/assessment/QuestionsRadioGroups";
import OrDivider from "@/components/common/OrDivider";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import VideoPicker from "@/components/form/VideoPicker";
import Button from "@/components/ui/Button";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { getAssessments } from "@/services/child/getAssessments";
import { updateAssessment } from "@/services/child/updateAssessment";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { PhoneIcon } from "@/constants/icons";

export interface FormValues {
  skiVideo: string;
  questions: { id: number | string; answer: string | null }[];
}

interface Props {}

export default function Assessment({}: Props) {
  const { id, firstName } = useLocalSearchParams<{
    id: string;
    firstName: string;
  }>();

  const { data, isError, isLoading } = useApiQuery(
    ["get-assessments", id],
    () => getAssessments({ id }),
  );
  console.log(data);

  const { mutate } = useApiMutation({
    mutationKey: ["update-assessments"],
    mutationFn: updateAssessment,
  });

  const handleSubmit = (values: FormValues) => {
    console.log(values.questions);
    mutate(
      {
        submittedAnswers: values.questions,
        id: id,
      },
      {
        onSuccess: () => {
          router.push({
            pathname: "/child/profile-created",
            params: { id, firstName },
          });
        },
        onError: () => {},
      },
    );
  };

  const navigateToHome = () => {
    router.push("/home");
  };

  if (isLoading) {
    return <Loading />;
  }

  if (isError || !data || data.length === 0) {
    return <Error />;
  }

  return (
    <ScrollView>
      <ScreenContainer>
        <TitleHeader title="Assessment" handleClose={() => {}} />
        <View className="my-4 h-1 origin-left bg-primary-500" />
        <Text className="mb-8 text-base font-roboto-400 leading-[18.75px]">
          Help us determine your child’s ski level to provide the best possible
          skiing experience
        </Text>

        <Formik
          initialValues={{
            skiVideo: "",
            questions:
              data?.map((question, index) => {
                return {
                  id: index + 1,
                  answer: null,
                };
              }) ?? [],
          }}
          onSubmit={handleSubmit}
        >
          {({ values, handleSubmit }) => (
            <View className="gap-8">
              <QuestionsRadioGroups questions={data} />

              <View className="gap-4">
                <View className="gap-2">
                  <Text className="text-lg font-roboto-700 font-bold leading-[21px]">
                    Ski Video
                  </Text>
                  <Text className="text-base font-roboto-400 leading-[18.75px]">
                    Upload a video of your child skiing for the most accurate
                    ski level
                  </Text>
                </View>

                <VideoPicker name="skiVideo" />
              </View>

              <OrDivider />

              <View className="relative">
                <Button
                  mode="outlined"
                  containerClassName="bg-transparent"
                  // onPress={onPress}
                  textColor="#000"
                >
                  Contact our team
                </Button>

                <View className="absolute left-9 top-1/2 -translate-y-1/2">
                  <PhoneIcon />
                </View>
              </View>

              <View className="gap-4">
                <View className="-mx-4 h-px w-[calc(100%+32px)] bg-[#C4C4C4]" />
                <View>
                  <Button
                    mode="contained"
                    containerClassName="bg-primary-500"
                    onPress={() => handleSubmit()}
                    disabled={
                      values.skiVideo === "" ||
                      Object.values(values.questions).some(
                        (q) => q.answer === null,
                      )
                    }
                  >
                    Complete
                  </Button>
                  <Button
                    mode="text"
                    containerClassName="bg-transparent"
                    onPress={navigateToHome}
                  >
                    I'will do it later
                  </Button>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScreenContainer>
    </ScrollView>
  );
}
