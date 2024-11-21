import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { Button, Checkbox } from "react-native-paper";
import { Formik } from "formik";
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
import { useUser } from "@/store/user-context";

export interface FormValues {
  firstName: string;
  lastName: string;
  nationality?: string;
  phone: string;
  email: string;
  district?: string;
  city?: string;
  homeAddress?: string;
  gender?: string;
  spokenLangs?: string;
  emergencyName?: string;
  emergencyCountryCode?: string;
  emergencyPhone?: string;
  homeDistrict?: string;
  homeCity?: string;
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

interface Props {}

export default function FillUserInfo({}: Props) {
  const { email, phone, userId } = useLocalSearchParams<{
    email: string;
    phone: string;
    userId: string;
  }>();
  const { userRole } = useUser();

  const handleSubmit = (values: FormValues) => {
    console.log(values);

    router.push({
      pathname: userId ? "/user" : "/profile-created",
      params: userId ? { isMe: "true" } : {},
    });
  };

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <TitleHeader
          title={userId ? "Edit information" : "Fill your information"}
        />

        <Formik
          initialValues={userId ? DUMMY_USER : getDefaultValues(email, phone)}
          onSubmit={handleSubmit}
          validationSchema={getValidationSchema(userRole)}
          validateOnMount
        >
          {({ handleSubmit, setFieldValue, isValid, values }) => (
            <View className="gap-8">
              <PersonalInfo />
              <ContactInfo
                validateEmailOnMount={!!email || !!userId}
                validatePhoneOnMount={!!phone || !!userId}
              />
              {userRole === "parent" && <Address />}
              {userRole === "teacher" && (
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
                  {userRole === "teacher" && (
                    <View className="flex-row justify-between items-center p-4">
                      <Text className="text-sm font-roboto-500 tracking-wide leading-[16.4px] font-medium">
                        Not Applicable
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
                    contentStyle={{ height: 56 }}
                    theme={{
                      roundness: 100,
                      colors: {
                        onSurfaceDisabled: "#fff",
                        surfaceDisabled: "#C4C4C4",
                      },
                    }}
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

const getDefaultValues = (email: string, phone: string) => ({
  firstName: "",
  lastName: "",
  nationality: "",
  email: email || "",
  phone: phone || "",
  city: "",
  district: "",
  homeAddress: "",
  gender: "",
  spokenLangs: "",
  emergencyName: "",
  emergencyCountryCode: "",
  emergencyPhone: "",
  homeDistrict: "",
  homeCity: "",
  seasonalDistrict: "",
  seasonalCity: "",
  seasonalAddress: "",
  bankName: "",
  iban: "",
  bankAccountNumber: "",
  termsAgreement: false,

  isValidationTriggered: false,
});

const DUMMY_USER = {
  firstName: "John",
  lastName: "Doe",
  nationality: "Lebanon",
  email: "John@doe.com",
  phone: "3123456",
  city: "Beirut",
  district: "Beirut",
  homeAddress: "Somewhere in beirut",
  gender: "male",
  spokenLangs: "Arabic, Englsh, French",
  emergencyName: "John Doe",
  emergencyCountryCode: "961",
  emergencyPhone: "3123456",
  homeDistrict: "Beirut",
  homeCity: "Beirut",
  seasonalDistrict: "Kfardebian",
  seasonalCity: "Fareya",
  seasonalAddress: "Somewhere in beirut",
  bankName: "Audi",
  iban: "21231231231232132123123123",
  bankAccountNumber: "311234123123",
  termsAgreement: true,

  isValidationTriggered: false,
};
