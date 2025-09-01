import { useRef, useState } from "react";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import * as DocumentPicker from "expo-document-picker";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import * as Yup from "yup";
import DateCalenderActionSheet from "@/components/common/DateCalenderActionSheet";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import Loading from "@/components/ui/Loading";
import { uploadCertificate } from "@/services/teacher/uploadCertificate";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";
import { UploadIcon } from "@/constants/icons";

interface FormValues {
  certificate: DocumentPicker.DocumentPickerAsset | null;
  certificateName: string;
  certificateIssuer: string;
  certificateIssueDate: dayjs.Dayjs;
  CertificateFileName: string;
}

const validationSchema = Yup.object().shape({
  certificate: Yup.mixed()
    .required("Certificate is required")
    .test("file", "A valid file is required", (value) => !!value),
  certificateName: Yup.string().trim().min(3, "Too short").required("Required"),
  certificateIssuer: Yup.string()
    .trim()
    .min(3, "Too short")
    .required("Required"),
  certificateIssueDate: Yup.date()
    .required("Certificate issue date is required")
    .typeError("Invalid date format"),
});

const handleFileUpload = async (setFieldValue: any) => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
    });
    if (!result.canceled && result.assets.length > 0) {
      setFieldValue("certificate", result.assets[0]);
      setFieldValue("CertificateFileName", result.assets[0].name);
      // setFieldTouched("certificate", true);
    }
  } catch (error) {
    console.error("Error in choosing file:", error);
  }
};

export default function Upload() {
  const [loading, setLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false); // Keep for certificate file error
  const calendarRef = useRef<BottomSheetModalMethods>(null);
  const { user } = useUser();
  const queryClient = useQueryClient();
  const { mutate } = useApiMutation({
    mutationKey: ["upload-certificate", user?.id],
    mutationFn: uploadCertificate,
  });

  const handleGoBack = () => {
    router.back();
  };

  const handleOpenCalendar = () => {
    console.log("Opening calendar");
    calendarRef.current?.present();
  };

  const handleSubmit = async (values: FormValues) => {
    setHasSubmitted(true); // For certificate file error on submit
    setLoading(true);
    mutate(
      {
        coachId: user?.id.toString() ?? "",
        file: values.certificate,
        name: values.certificateName,
        issuer: values.certificateIssuer,
        token: user?.token ?? "",
        issued_at: values.certificateIssueDate.format("YYYY-MM-DD"),
      },
      {
        onSuccess: () => {
          console.log("File uploaded successfully!");
          setLoading(false);
          queryClient.invalidateQueries({
            queryKey: ["certificates"],
          });
          Toast.show("Certificate uploaded successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
          handleGoBack();
        },
        onError: (error) => {
          console.log("Error while uploading certificate :", error);
          setLoading(false);
          Toast.show(
            "Something went wrong while uploading certificate, please try again later",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
        },
      },
    );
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
                accepted. You are responsible for the legitimacy of the
                information.
              </Text>
            </View>

            <Formik
              initialValues={{
                certificate: null,
                certificateName: "",
                certificateIssuer: "",
                certificateIssueDate: dayjs(),
                CertificateFileName: "",
              }}
              onSubmit={handleSubmit}
              validationSchema={validationSchema}
              validateOnBlur={true} // Validate on blur
              validateOnChange={true} // Validate on change
              validateOnMount={false}
            >
              {({ handleSubmit, setFieldValue, errors, values, touched }) => (
                <>
                  {/* {!values.certificate ? (
                    <TouchableOpacity
                      onPress={() => handleFileUpload(setFieldValue)}
                      className={`border ${
                        hasSubmitted && errors.certificate
                          ? "border-error-500"
                          : "border-primary-500"
                      } p-8 items-center justify-center transition-colors gap-2 rounded-xl`}
                    >
                      <UploadIcon width={48} height={48} />
                      <Text className="text-center font-roboto-400 text-base leading-normal">
                        Tap to upload certificate
                      </Text>
                      {hasSubmitted && errors.certificate && (
                        <Text className="text-red-500">
                          {errors.certificate}
                        </Text>
                      )}
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => handleFileUpload(setFieldValue)}
                    >
                      <View className="border m-0 border-primary-500 w-[340px] h-[140px] p-8 items-center justify-center transition-colors rounded-xl">
                        <Text className="text-center text-[18px] font-roboto-400 text-base leading-normal font-bold">
                          {values.CertificateFileName}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  )} */}

                  {!values.certificate ? (
                    <View>
                      <TouchableOpacity
                        onPress={() => handleFileUpload(setFieldValue)}
                        className={`border ${
                          (hasSubmitted || touched.certificate) &&
                          errors.certificate
                            ? "border-error-500"
                            : "border-primary-500"
                        } p-8 items-center justify-center transition-colors gap-2 rounded-xl`}
                      >
                        <UploadIcon width={48} height={48} />
                        <Text className="text-center font-roboto-400 text-base leading-normal">
                          Tap to upload certificate
                        </Text>
                      </TouchableOpacity>
                      {(hasSubmitted || touched.certificate) &&
                        errors.certificate && (
                          <Text className="text-red-500 mt-2 ml-2">
                            {errors.certificate}
                          </Text>
                        )}
                    </View>
                  ) : (
                    <TouchableOpacity
                      onPress={() => handleFileUpload(setFieldValue)}
                    >
                      <View className="border m-0 border-primary-500 w-[340px] h-[140px] p-8 items-center justify-center transition-colors rounded-xl">
                        <Text className="text-center text-[18px] font-roboto-400 text-base leading-normal font-bold">
                          {values.CertificateFileName}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  )}
                  <View>
                    <Text className="text-lg font-bold font-roboto-700 leading-normal mb-4">
                      Certificate information
                    </Text>
                    <InputField<FormValues>
                      label="Certificate name"
                      name="certificateName"
                      className={`rounded-b-none border ${
                        touched.certificateName && errors.certificateName
                          ? "border-error-500"
                          : ""
                      }`}
                    />
                    {/* {touched.certificateName && errors.certificateName && (
                      <Text className="text-red-500">
                        {errors.certificateName}
                      </Text>
                    )} */}

                    <InputField<FormValues>
                      label="Certificate issuer"
                      name="certificateIssuer"
                      className={`-my-0.5 rounded-none ${
                        touched.certificateIssuer && errors.certificateIssuer
                          ? "border-error-500"
                          : ""
                      }`}
                    />
                    {/* {touched.certificateIssuer && errors.certificateIssuer && (
                      <Text className="text-red-500">
                        {errors.certificateIssuer}
                      </Text>
                    )} */}

                    <InputField<FormValues>
                      readOnly
                      label="Certificate issue date"
                      name="certificateIssueDate"
                      className={`rounded-t-none ${
                        touched.certificateIssueDate &&
                        errors.certificateIssueDate
                          ? "border-error-500"
                          : ""
                      }`}
                      labelClassName="w-80"
                      onPress={handleOpenCalendar}
                      formatValue={(value) =>
                        value
                          ? (value as dayjs.Dayjs).format("YYYY-MM-DD")
                          : "Select date"
                      }
                    />
                    <DateCalenderActionSheet
                      ref={calendarRef}
                      title="Dates"
                      pickerProps={{
                        mode: "single",
                        date: values.certificateIssueDate,
                        onChange: ({ date }) => {
                          console.log("date", date);
                          if (!date) return;
                          setFieldValue("certificateIssueDate", date);
                        },
                        maxDate: dayjs(),
                      }}
                    />
                    {/* {touched.certificateIssueDate &&
                      errors.certificateIssueDate && (
                        <Text className="text-red-500">
                          {errors.certificateIssueDate}
                        </Text>
                      )} */}
                  </View>

                  <View className="mt-8">
                    <Button
                      mode="contained"
                      containerClassName="bg-primary-500"
                      onPress={() => handleSubmit()}
                    >
                      {loading ? (
                        <Loading size={"small"} color="white" />
                      ) : (
                        "Upload"
                      )}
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
