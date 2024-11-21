import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { Formik } from "formik";
import * as Yup from "yup";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import ImagePicker from "@/components/form/ImagePicker";
import InputField from "@/components/form/InputField";

interface FormValues {
  certificateImage: string;
  certificateName: string;
  certificateIssuer: string;
  certificateIssueDate: string;
  isValidationTriggered?: boolean;
}

interface Props {}

const validationSchema = Yup.object().shape({
  certificateImage: Yup.string().trim().required("required"),
  certificateName: Yup.string().trim().min(3, "To Short").required("required"),
  certificateIssuer: Yup.string()
    .trim()
    .min(3, "To Short")
    .required("required"),
  certificateIssueDate: Yup.string()
    .trim()
    .min(3, "To Short")
    .required("required"),
});

export default function upload({}: Props) {
  const handleGoBack = () => {
    router.back();
  };

  const handleSubmit = (values: FormValues) => {
    console.log(values);
    handleGoBack();
  };

  return (
    <ScrollView>
      <ScreenContainer>
        <View>
          <TitleHeader
            title="Upload Certificate"
            className="mb-8"
            onGoBack={handleGoBack}
          />
          <View className="gap-4">
            <View className="gap-2">
              <Text className="text-lg font-bold font-roboto-700">
                Upload certificate
              </Text>
              <Text className="text-base font-roboto-400 leading-normal">
                Your uploaded certificate will be verified before being
                accepted. Your are responsible for the legitimacy of the
                information
              </Text>
            </View>

            <Formik
              initialValues={{
                certificateImage: "",
                certificateName: "",
                certificateIssuer: "",
                certificateIssueDate: "",
                isValidationTriggered: false,
              }}
              onSubmit={handleSubmit}
              validationSchema={validationSchema}
            >
              {({ handleSubmit, setFieldValue }) => (
                <>
                  <ImagePicker
                    name="certificateImage"
                    instructions="Upload certificate"
                  />
                  <View>
                    <Text className="text-lg font-bold font-roboto-700 leading-normal mb-4">
                      Certificate information
                    </Text>
                    <InputField<FormValues>
                      label="Certificate name"
                      name="certificateName"
                      className="rounded-b-none"
                    />
                    <InputField<FormValues>
                      label="Certificate issuer"
                      name="certificateIssuer"
                      className="-my-0.5 rounded-none"
                    />

                    <InputField<FormValues>
                      label="Certificate issue date"
                      name="certificateIssueDate"
                      className="rounded-t-none"
                      labelClassName="w-80"
                    />
                  </View>

                  <View className="mt-14">
                    <Button
                      mode="contained"
                      contentStyle={{ height: 56 }}
                      theme={{ roundness: 100 }}
                      onPress={() => {
                        setFieldValue("isValidationTriggered", true);
                        handleSubmit();
                      }}
                    >
                      Upload
                    </Button>
                  </View>
                </>
              )}
            </Formik>
          </View>
        </View>
      </ScreenContainer>
    </ScrollView>
  );
}
