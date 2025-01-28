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
    setFieldValue("smsReminders", !values.smsReminders);
    handleSubmit();
  };

  const handleEmailChange = () => {
    setFieldValue("emailReminders", !values.emailReminders);
    handleSubmit();
  };

  const handlePushNotificationChange = () => {
    setFieldValue(
      "pushNotificationReminders",
      !values.pushNotificationReminders,
    );
    handleSubmit();
  };

  return (
    <SectionContainer title="Reminders">
      <ArrowPressable
        text="SMS Notifications"
        RightComponent={
          <Switch value={values.smsReminders} onValueChange={handleSmsChange} />
        }
        onPress={handleSmsChange}
      />

      <Divider className="mx-4" />

      <ArrowPressable
        text="Email Notifications"
        RightComponent={
          <Switch
            value={values.emailReminders}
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
            value={values.pushNotificationReminders}
            onValueChange={handlePushNotificationChange}
          />
        }
        onPress={handlePushNotificationChange}
      />
    </SectionContainer>
  );
}
