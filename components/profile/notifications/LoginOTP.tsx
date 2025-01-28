import { NotificationsSettings } from "@/lib/mappers/notifications/NotificationsSettings";
import { useFormikContext } from "formik";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import Switch from "@/components/common/Switch";
import SectionContainer from "../SectionContainer";

export default function LoginOTP() {
  const { values, setFieldValue, handleSubmit } =
    useFormikContext<NotificationsSettings>();

  const handleSmsChange = () => {
    setFieldValue("loginSms", !values.loginSms);
    handleSubmit();
  };

  const handleEmailChange = () => {
    setFieldValue("loginEmail", !values.loginEmail);
    handleSubmit();
  };

  return (
    <SectionContainer title="Login OTP">
      <ArrowPressable
        text="SMS Notifications"
        RightComponent={
          <Switch value={values.loginSms} onValueChange={handleSmsChange} />
        }
        onPress={handleSmsChange}
      />

      <Divider className="mx-4" />

      <ArrowPressable
        text="Email Notifications"
        RightComponent={
          <Switch value={values.loginEmail} onValueChange={handleEmailChange} />
        }
        onPress={handleEmailChange}
      />
    </SectionContainer>
  );
}
