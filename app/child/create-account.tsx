import { router } from "expo-router";
import { ScrollView, View } from "react-native";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import * as Yup from "yup";
import AdditionalInfo from "@/components/child/AdditionalInfo";
import PersonalInfo from "@/components/child/PersonalInfo";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import { createChild } from "@/services/child/createChild";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";
import { ArrowRightIcon } from "@/constants/icons";

export interface FormValues {
  firstName: string;
  lastName: string;
  gender: string;
  spokenLanguages: string;
  school: string;
  isValidationTriggered: boolean;
}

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

export default function CreateAccount() {
  const { user } = useUser();
  const { mutate } = useApiMutation({
    mutationKey: ["create-child"],
    mutationFn: createChild,
  });

  if (user?.role !== "user") return null;

  const handleSubmit = (
    values: FormValues,
    { setSubmitting }: { setSubmitting: (val: boolean) => void }
  ) => {
    mutate(
      {
        child: {
          firstname: values.firstName,
          lastname: values.lastName,
          gender: values.gender,
          spokenLanguages: values.spokenLanguages,
          school: values.school,
        },
      },
      {
        onSuccess: (data) => {
          router.push({
            pathname: "/child/assessment/[id]",
            params: {
              id: data.data.id,
              firstName: data.data.attributes.firstname,
            },
          });
        },
        onError: (error) => {
          Toast.show(
            "Something went wrong while creating a child, please try again later",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
          console.log(error);
        },
        onSettled: () => {
          setSubmitting(false); // لازم تفك الإرسال بعد انتهاء العملية
        },
      },
    );
  };

  return (
    <ScrollView className="">
      <ScreenContainer className="!h-screen !pb-[24px] !pt-[24px] flex-grow">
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
          isInitialValid={false}
        >
          {({
            handleSubmit,
            setFieldValue,
            values,
            isValid,
            isSubmitting,
          }) => (
            <View className="grow justify-between">
              <View className="gap-8">
                <PersonalInfo />
                <AdditionalInfo />
              </View>

              <View className="gap-4 mt-10">
                <View className="-mx-4 h-px w-[calc(100%+32px)] bg-[#C4C4C4]" />
                <View className="relative">
                  <Button
                    mode="contained"
                    textColor="#fff"
                    onPress={() => {
                      handleSubmit();
                      setFieldValue("isValidationTriggered", true);
                    }}
                    disabled={!isValid || isSubmitting}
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
