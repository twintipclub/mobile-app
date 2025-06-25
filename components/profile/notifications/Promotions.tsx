import { NotificationsSettings } from "@/lib/mappers/notifications/NotificationsSettings";
import { useFormikContext } from "formik";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import Switch from "@/components/common/Switch";
import SectionContainer from "../SectionContainer";

export default function Reminders() {
  const { values, setFieldValue, handleSubmit } =
    useFormikContext<NotificationsSettings>();

  const handleSmsChange = () => {
    setFieldValue("smsPromotions", !values.smsPromotions);
    handleSubmit();
  };

  const handleEmailChange = () => {
    setFieldValue("emailPromotions", !values.emailPromotions);
    handleSubmit();
  };

  const handlePushNotificationChange = () => {
    setFieldValue(
      "pushNotificationPromotions",
      !values.pushNotificationPromotions,
    );
    handleSubmit();
  };

  return (
    <SectionContainer title="Promotions">
      <ArrowPressable
        text="SMS Notifications"
        RightComponent={
          <Switch
            value={values.smsPromotions}
            onValueChange={handleSmsChange}
          />
        }
        onPress={handleSmsChange}
      />

      <Divider className="mx-4" />

      <ArrowPressable
        text="Email Notifications"
        RightComponent={
          <Switch
            value={values.emailPromotions}
            onValueChange={handleEmailChange}
          />
        }
        onPress={handleEmailChange}
      />

      <Divider className="mx-4" />

      <ArrowPressable
        text="Push Notifications"
        RightComponent={
          <Switch
            value={values.pushNotificationPromotions}
            onValueChange={handlePushNotificationChange}
          />
        }
        onPress={handlePushNotificationChange}
      />
    </SectionContainer>
  );
}
