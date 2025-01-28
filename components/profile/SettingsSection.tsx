import { router } from "expo-router";
import Divider from "@/components/common/Divider";
import ArrowPressable from "../common/ArrowPressable";
import SectionContainer from "./SectionContainer";
import { useUser } from "@/store/user-context";
import { BellIcon, PersonIcon } from "@/constants/icons";

export default function SettingsSection() {
  const { user } = useUser();

  const handleGoToNotifications = () => {
    router.push("/profile/settings/notifications");
  };

  const handleGoToLoginAndSecurity = () => {
    router.push("/profile/settings/login-and-security");
  };

  return (
    <SectionContainer title="Settings">
      <ArrowPressable
        text="Notifications"
        onPress={handleGoToNotifications}
        Icon={<BellIcon />}
      />
      {user?.role !== "athlete" && (
        <>
          <Divider className="mx-4" />
          <ArrowPressable
            text="Login and security"
            onPress={handleGoToLoginAndSecurity}
            Icon={<PersonIcon />}
          />
        </>
      )}
    </SectionContainer>
  );
}
