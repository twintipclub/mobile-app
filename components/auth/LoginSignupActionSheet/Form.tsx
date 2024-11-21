import { useMemo, useState } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";
import { getEmailValidationSchema } from "@/lib/getEmailValidationSchema";
import { getPhoneValidationSchema } from "@/lib/getPhoneNumberValidationSchema";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Formik } from "formik";
import * as Yup from "yup";
import OrDivider from "@/components/common/OrDivider";
import InputField from "@/components/form/InputField";
import OtherOptionButton from "./OtherOptionButton";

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
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");
  const validationSchema = useMemo(
    () => getValidationSchema(loginMethod),
    [loginMethod],
  );

  const handleChangeFirstPartyLoginMethod = () => {
    setLoginMethod((prev) => (prev === "email" ? "phone" : "email"));
  };

  const handleFormSubmit = (values: FormValues) => {
    console.log(values);

    // TODO: handle login/signup API call

    closeActionSheet();
    // FIXME: fix this type issue
    if (loginMethod === "email")
      router.push({
        pathname: "/otp/email",
        params: {
          successPath: "/fill-user-info",
          email: values.email.trim().toLowerCase(),
        },
      });
    else if (loginMethod === "phone")
      router.push({
        pathname: "/otp/phone",
        params: {
          successPath: "/fill-user-info",
          phone: values.phone.trim(),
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
              inputClassName="w-[200px]"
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
              inputClassName="w-[85px]"
            />
          )}

          <Text className="mb-8 mt-4 text-sm font-roboto-400">
            We will send you an OTP to log you in. {"\n"}
            If you do not have an account we will start the registration process
          </Text>

          <Button
            mode="contained"
            contentStyle={{ height: 56 }}
            theme={{ roundness: 100 }}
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
