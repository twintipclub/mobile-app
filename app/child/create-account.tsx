import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import { Button } from "react-native-paper";
import { Formik } from "formik";
import * as Yup from "yup";
import AdditionalInfo from "@/components/child/AdditionalInfo";
import PersonalInfo from "@/components/child/PersonalInfo";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import { ArrowRightIcon } from "@/constants/icons";

export interface FormValues {
  firstName: string;
  lastName: string;
  gender: string;
  spokenLanguages: string;
  school: string;
  isValidationTriggered: boolean;
}

interface Props {}

const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .trim()
    .min(2, "Too Short")
    .max(30, "Too long")
    .required("First name is required"),
  lastName: Yup.string()
    .trim()
    .min(2, "Too Short")
    .max(30, "Too long")
    .required("Last name is required"),
  gender: Yup.string().required("Gender is required"),
  spokenLanguages: Yup.string()
    .trim()
    .min(2, "Too Short")
    .max(30, "Too long")
    .required("Spoken languages is required"),
  school: Yup.string().required("School is required"),
});

export default function CreateAccount({}: Props) {
  const handleSubmit = (values: FormValues) => {
    // TODO: handle api call and take the real child id from the response
    const childId = "1";

    router.push({
      pathname: "/child/assessment",
      params: { childId, firstName: values.firstName },
    });
  };

  return (
    <ScrollView>
      <ScreenContainer>
        <TitleHeader title="Create a Child Account" handleClose={() => {}} />

        <View className="relative my-4">
          <View className="h-1 bg-[#D9D9D9]" />
          <View className="absolute inset-y-0 h-1 w-1/2 origin-left bg-primary-500" />
        </View>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            gender: "",
            spokenLanguages: "",
            school: "",
            isValidationTriggered: false,
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          {({ handleSubmit, setFieldValue, values }) => (
            <View className="grow justify-between">
              <View className="gap-8">
                <PersonalInfo />
                <AdditionalInfo />
              </View>

              <View className="gap-4">
                <View className="-mx-4 h-px w-[calc(100%+32px)] bg-[#C4C4C4]" />
                <View className="relative">
                  <Button
                    mode="contained"
                    contentStyle={{ height: 56 }}
                    textColor="#fff"
                    theme={{
                      roundness: 100,
                      colors: {
                        disabled: "#C4C4C4",
                        primary: "#000",
                        onSurfaceDisabled: "#fff",
                      },
                    }}
                    onPress={() => {
                      handleSubmit();
                      setFieldValue("isValidationTriggered", true);
                    }}
                    disabled={Object.values(values).every(
                      (value) => value === "" || typeof value === "boolean",
                    )}
                  >
                    Proceed
                  </Button>

                  <View className="absolute right-10 top-1/2 -translate-y-1/2">
                    <ArrowRightIcon />
                  </View>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScreenContainer>
    </ScrollView>
  );
}
