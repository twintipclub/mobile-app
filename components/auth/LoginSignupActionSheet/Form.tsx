import { useMemo, useState } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { getEmailValidationSchema } from "@/lib/validation-schemas/getEmailValidationSchema";
import { getPhoneValidationSchema } from "@/lib/validation-schemas/getPhoneNumberValidationSchema";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Formik, FormikHelpers } from "formik";
import * as Yup from "yup";
import OrDivider from "@/components/common/OrDivider";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import OtherOptionButton from "./OtherOptionButton";
import { loginWithEmail } from "@/services/auth/loginWithEmail";
import { loginWithPhoneNumber } from "@/services/auth/loginWithPhoneNumber";
import { useApiMutation } from "@/hooks/useApiMutation";

interface Props {
  closeActionSheet: () => void;
}

interface FormValues {
  email: string;
  phone: string;
  isValidationTriggered: boolean;
}

const getValidationSchema = (loginMethod: "email" | "phone") =>
  Yup.object().shape({
    email:
      loginMethod === "email"
        ? getEmailValidationSchema().required("Required")
        : getEmailValidationSchema(),
    phone:
      loginMethod === "phone"
        ? getPhoneValidationSchema().required("Required")
        : getPhoneValidationSchema(),
  });

export default function Form({ closeActionSheet }: Props) {
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("phone");
  const validationSchema = useMemo(
    () => getValidationSchema(loginMethod),
    [loginMethod],
  );
  const { mutate } = useApiMutation({
    mutationKey: ["login"],
    mutationFn: loginMethod === "email" ? loginWithEmail : loginWithPhoneNumber,
  });

  const handleChangeFirstPartyLoginMethod = () => {
    setLoginMethod((prev) => (prev === "email" ? "phone" : "email"));
  };

  const handleFormSubmit = async (
    values: FormValues,
    { setErrors }: FormikHelpers<FormValues>,
  ) => {
    console.log(values);

    mutate(loginMethod === "email" ? values.email : values.phone, {
      onSuccess: (data) => {
        closeActionSheet();
        if (loginMethod === "email") {
          router.push({
            pathname: "/otp/auth/email",
            params: {
              successPath: "/fill-user-info",
              email: values.email.trim().toLowerCase(),
            },
          });
        } else if (loginMethod === "phone")
          router.push({
            pathname: "/otp/auth/phone",
            params: {
              successPath: "/fill-user-info",
              phone: values.phone.trim(),
            },
          });
      },
      onError: (error) => {
        setErrors({
          [loginMethod === "email" ? "email" : "phone"]: "incorrect",
        });
        console.error("Failed to login:", error);
      },
    });
  };

  return (
    <Formik
      initialValues={{ email: "", phone: "", isValidationTriggered: true }}
      onSubmit={handleFormSubmit}
      validationSchema={validationSchema}
      key={loginMethod}
    >
      {({ handleSubmit, resetForm }) => (
        <View className="w-full px-4 pb-[34px] pt-8">
          {loginMethod === "email" ? (
            <InputField<FormValues>
              Icon={<Ionicons name="mail" size={24} color="#C4C4C4" />}
              name="email"
              label="Email"
            />
          ) : (
            <InputField<FormValues>
              Icon={
                <MaterialIcons name="local-phone" size={24} color="#C4C4C4" />
              }
              name="phone"
              type="phone"
              label="Phone Number"
              inputMode="numeric"
            />
          )}

          <Text className="mb-8 mt-4 text-sm font-roboto-400">
            We will send you an OTP to log you in. {"\n"}
            If you do not have an account we will start the registration process
          </Text>

          <Button
            mode="contained"
            containerClassName="bg-primary-500"
            onPress={() => handleSubmit()}
          >
            Continue
          </Button>

          <OrDivider className="my-8" />

          <View className="flex gap-2">
            <OtherOptionButton
              text={
                firstPartyLoginMethods[
                  loginMethod === "email" ? "phone" : "email"
                ].text
              }
              Icon={
                firstPartyLoginMethods[
                  loginMethod === "email" ? "phone" : "email"
                ].Icon
              }
              onPress={() => {
                resetForm();
                handleChangeFirstPartyLoginMethod();
              }}
            />
            <OtherOptionButton
              text="Continue with Apple"
              Icon={() => <Ionicons name="logo-apple" size={20} />}
            />
            <OtherOptionButton
              text="Continue with Google"
              Icon={() => <Ionicons name="logo-google" size={20} />}
            />
            <OtherOptionButton
              text="Continue with Facebook"
              Icon={() => <Ionicons name="logo-facebook" size={20} />}
            />
          </View>
        </View>
      )}
    </Formik>
  );
}

const firstPartyLoginMethods = {
  email: {
    text: "Continue with Email",
    Icon: () => <Ionicons name="mail" size={20} />,
  },
  phone: {
    text: "Continue with Phone number",
    Icon: () => <MaterialIcons name="local-phone" size={20} />,
  },
};
