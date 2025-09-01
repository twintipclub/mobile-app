import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { Checkbox } from "react-native-paper";
import { preparePhoneNumber } from "@/lib/preparePhoneNumber";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import Address from "@/components/auth/FillUserInfo/Address";
import ContactInfo from "@/components/auth/FillUserInfo/ContactInfo";
import EmergencyContact from "@/components/auth/FillUserInfo/EmergencyContact";
import HomeAddress from "@/components/auth/FillUserInfo/HomeAddress";
import PaymentDetails from "@/components/auth/FillUserInfo/PaymentDetails";
import PersonalInfo from "@/components/auth/FillUserInfo/PersonalInfo";
import SeasonalAddress from "@/components/auth/FillUserInfo/SeasonalAddress";
import { getValidationSchema } from "@/components/auth/FillUserInfo/validationSchema";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import { patchProfile } from "@/services/profile/patchProfile";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";

export interface FormValues {
  firstName: string;
  lastName: string;
  nationality?: string;
  phone: string;
  email: string;
  homeDistrict?: string;
  homeCity?: string;
  homeAddress?: string;
  gender?: string;
  spokenLangs?: string;
  emergencyName?: string;
  emergencyCountryCode?: string;
  emergencyPhone?: string;
  seasonalNotApplicable?: boolean;
  seasonalDistrict?: string;
  seasonalCity?: string;
  seasonalAddress?: string;
  bankName?: string;
  iban?: string;
  bankAccountNumber?: string;
  termsAgreement?: boolean;

  isValidationTriggered?: boolean;
}

export default function FillUserInfo() {
  const { email, phone, userId } = useLocalSearchParams<{
    email: string;
    phone: string;
    userId: string;
  }>();
  const { mutate } = useApiMutation({
    mutationFn: patchProfile,
  });
  const { patchUser, user } = useUser();

  if (user?.roles.includes("athlete")) return null;

  const handleSubmit = (values: FormValues) => {
    mutate(
      {
        profile: {
          firstname: values.firstName,
          lastname: values.lastName,
          email: values.email,
          phone: preparePhoneNumber(values.phone),
          nationality: values.nationality || "lebanon",
          district: values.homeDistrict || "",
          city: values.homeCity || "",
          address: values.homeAddress || "",
        },
      },
      {
        onSuccess: (data) => {
          patchUser(data);
          router.push({
            pathname: userId ? "/user/[id]" : "/profile-created",
            params: { id: userId },
          });
          // router.back();
          Toast.show("profile updated successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
        },
        onError: (error) => {
          console.log(error);
          Toast.show("Something went wrong, please try again later", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "red",
            textColor: "white",
          });
        },
      },
    );
  };

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <TitleHeader
          title={userId ? "Edit information" : "Fill your information"}
        />

        <Formik
          initialValues={getInitialValues(user, email, phone)}
          onSubmit={handleSubmit}
          validationSchema={user && getValidationSchema(user?.roles)}
          validateOnChange={true}
          validateOnBlur={true}
        >
          {({ handleSubmit, setFieldValue, isValid, values }) => (
            <View className="gap-8">
              <PersonalInfo />
              <ContactInfo
                validateEmailOnMount={!!email || !!userId}
                validatePhoneOnMount={!!phone || !!userId}
              />
              {user?.roles.includes("user") && <Address />}
              {user?.roles.includes("coach") && (
                <>
                  <EmergencyContact />
                  <HomeAddress />
                  <SeasonalAddress />
                  <PaymentDetails />
                </>
              )}

              <View className="gap-4">
                <View className="-mx-4 h-px w-[calc(100%+32px)] bg-[#C4C4C4]" />
                <View className="gap-2">
                  {user?.roles.includes("coach") && (
                    <View className="flex-row justify-between items-center p-4">
                      <Text className="text-sm font-roboto-500 tracking-wide leading-[16.4px] font-medium">
                        Agree to{" "}
                        <Text className="underline">terms and conditions</Text>
                      </Text>
                      <Checkbox
                        status={values.termsAgreement ? "checked" : "unchecked"}
                        onPress={() =>
                          setFieldValue(
                            "termsAgreement",
                            !values.termsAgreement,
                          )
                        }
                        color="#000"
                      />
                    </View>
                  )}

                  <Button
                    mode="contained"
                    containerClassName="bg-primary-500"
                    textColor="#fff"
                    onPress={() => {
                      handleSubmit();
                      setFieldValue("isValidationTriggered", true);
                    }}
                    disabled={!isValid}
                  >
                    Save info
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

const getInitialValues = (
  user: Extract<User, ParentUser | TeacherUser> | null,
  email: string,
  phone: string,
) => ({
  firstName: user?.firstName || "",
  lastName: user?.lastName || "",
  phone: phone || "",
  email: email || "",
  homeDistrict: user?.homeDistrict || "",
  homeCity: user?.homeCity || "",
  homeAddress: user?.homeAddress || "",
  ...(user?.roles.includes("coach")
    ? {
        gender: user?.gender || "",
        spokenLangs: user?.spokenLangs || "",
        emergencyName: user?.emergencyName || "",
        emergencyCountryCode: user?.emergencyCountryCode || "",
        emergencyPhone: user?.emergencyPhone || "",
        seasonalNotApplicable: !(
          user?.emergencyName &&
          user?.emergencyCountryCode &&
          user?.emergencyPhone
        ),
        seasonalDistrict: user?.seasonalDistrict || "",
        seasonalCity: user?.seasonalCity || "",
        seasonalAddress: user?.seasonalAddress || "",
        bankName: user?.bankName || "",
        iban: user?.iban || "",
        bankAccountNumber: user?.bankAccountNumber || "",
      }
    : {}),
  ...(user?.roles.includes("user")
    ? { nationality: user?.nationality || "" }
    : {}),
  termsAgreement: true,
  isValidationTriggered: false,
});
