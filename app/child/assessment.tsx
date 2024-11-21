import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { Formik } from "formik";
import QuestionsRadioGroups from "@/components/child/assessment/QuestionsRadioGroups";
import OrDivider from "@/components/common/OrDivider";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import VideoPicker from "@/components/form/VideoPicker";
import { PhoneIcon } from "@/constants/icons";

export interface FormValues {
  skiVideo: string;
  questions: Record<string, string | null>;
}

interface Props {}

export default function Assessment({}: Props) {
  const { childId, firstName } = useLocalSearchParams<{
    childId: string;
    firstName: string;
  }>();

  const handleSubmit = (values: FormValues) => {
    console.log(values);
    // TODO: Handle form submission and API call

    router.push({
      pathname: "/child/profile-created",
      params: { childId, firstName },
    });
  };

  const navigateToHome = () => {
    router.push("/home");
  };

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
            questions: QUESTIONS.reduce(
              (acc: Record<string, string | null>, question) => {
                acc[question.title] = null;
                return acc;
              },
              {} as Record<string, string | null>,
            ),
          }}
          onSubmit={handleSubmit}
        >
          {({ values, handleSubmit }) => (
            <View className="gap-8">
              <QuestionsRadioGroups questions={QUESTIONS} />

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
                  contentStyle={{ height: 56 }}
                  theme={{ roundness: 100 }}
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
                    contentStyle={{ height: 56 }}
                    theme={{
                      roundness: 100,
                      colors: {
                        surfaceDisabled: "#C4C4C4",
                        onSurfaceDisabled: "#fff",
                      },
                    }}
                    onPress={() => handleSubmit()}
                    disabled={
                      values.skiVideo === "" ||
                      Object.values(values.questions).some((q) => q === null)
                    }
                  >
                    Complete
                  </Button>
                  <Button mode="text" onPress={navigateToHome}>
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

const QUESTIONS = [
  {
    title: "Question 1",
    answers: ["Answer 1", "Answer 2", "Answer 3", "Answer 4"],
  },
  {
    title: "Question 2",
    answers: ["Answer 1", "Answer 2", "Answer 3", "Answer 4"],
  },
  {
    title: "Question 3",
    answers: ["Answer 1", "Answer 2", "Answer 3", "Answer 4"],
  },
];
