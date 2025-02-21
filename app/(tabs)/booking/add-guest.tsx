import { ScrollView, Text, View } from "react-native";
import { getEmailValidationSchema } from "@/lib/validation-schemas/getEmailValidationSchema";
import { getPhoneValidationSchema } from "@/lib/validation-schemas/getPhoneNumberValidationSchema";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Formik } from "formik";
import * as Yup from "yup";
import ScreenContainer from "@/components/common/ScreenContainer";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import TitleHeader from "@/components/common/TitleHeader";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/constants/icons";

export interface FormValues {
  firstName: string;
  lastName: string;
  phoneNumber: number | string;
  email: string;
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
  phoneNumber: getPhoneValidationSchema().required("Phone Number is required"),
  email: getEmailValidationSchema().optional(),
});

export default function CreateAccount() {
  const handleSubmit = (values: FormValues) => {
    console.log("Submitted values:", values);
  };

  return (
    <ScrollView>
      <ScreenContainer>
        <TitleHeader title="Fill Guest information" />

        <View className="relative my-4">
          <View className="h-1 bg-transparent" />
          <View className="absolute inset-y-0 h-1 w-1/2 origin-left bg-transparent" />
        </View>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            phoneNumber: "",
            email: "",
            isValidationTriggered: false,
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
          isInitialValid={false}
        >
          {({ handleSubmit, setFieldValue, values, isValid }) => (
            <View className="grow justify-between">
              <View className="gap-8">
                {/* Personal Info */}
                <SectionContainerWithTitle title="Personal information">
                  <View>
                    <InputField<FormValues>
                      label="First name"
                      name="firstName"
                      className="rounded-b-none"
                    />

                    <InputField<FormValues>
                      label="Last name"
                      name="lastName"
                      className="-my-0.5 rounded-t-none"
                    />
                  </View>
                </SectionContainerWithTitle>

                {/* Contact info */}
                <SectionContainerWithTitle title="Contact info">
                  <InputField<FormValues>
                    label="Phone number"
                    name="phoneNumber"
                    Icon={
                      <MaterialIcons
                        name="local-phone"
                        size={24}
                        color="#C4C4C4"
                      />
                    }
                    type="phone"
                    inputMode="numeric"
                  />
                  <InputField<FormValues>
                    label="Email Address"
                    name="email"
                    Icon={
                      <View className="flex flex-row items-center gap-4">
                        <Text className="text-xs font-roboto-500 font-medium text-[#C4C4C4]">
                          Optional
                        </Text>
                        <Ionicons name="mail" size={24} color="#C4C4C4" />
                      </View>
                    }
                    iconClassName="w-[86px] items-end"
                  />

                  <Text className="text-sm font-roboto-400 leading-4">
                    We’ll send you confirmations and receipts
                  </Text>
                </SectionContainerWithTitle>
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
                    disabled={!isValid}
                  >
                    Confirm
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
