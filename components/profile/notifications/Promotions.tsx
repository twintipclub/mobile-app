import { useState } from "react";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import Switch from "@/components/common/Switch";
import SectionContainer from "../SectionContainer";

interface Props {}

export default function Reminders({}: Props) {
  const [sms, setSms] = useState(true);
  const [email, setEmail] = useState(true);
  const [pushNotification, setPushNotification] = useState(true);

  const handleSmsChange = () => {
    setSms((prev) => !prev);
  };

  const handleEmailChange = () => {
    setEmail((prev) => !prev);
  };

  const handlePushNotificationChange = () => {
    setPushNotification((prev) => !prev);
  };

  return (
    <SectionContainer title="Promotions">
      <ArrowPressable
        text="SMS Notifications"
        RightComponent={
          <Switch
            value={sms}
            onValueChange={handleSmsChange}
            className="-translate-x-full"
          />
        }
        onPress={handleSmsChange}
      />

      <Divider className="mx-4" />

      <ArrowPressable
        text="Email Notifications"
        RightComponent={
          <Switch
            value={email}
            onValueChange={handleEmailChange}
            className="-translate-x-full"
          />
        }
        onPress={handleEmailChange}
      />

      <Divider className="mx-4" />

      <ArrowPressable
        text="Push Notifications"
        RightComponent={
          <Switch
            value={pushNotification}
            onValueChange={handlePushNotificationChange}
            className="-translate-x-full"
          />
        }
        onPress={handlePushNotificationChange}
      />
    </SectionContainer>
  );
}
