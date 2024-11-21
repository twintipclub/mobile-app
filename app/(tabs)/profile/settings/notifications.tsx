import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import LoginOTP from "@/components/profile/notifications/LoginOTP";
import Promotions from "@/components/profile/notifications/Promotions";
import Reminders from "@/components/profile/notifications/Reminders";

interface Props {}

export default function notifications({}: Props) {
  return (
    <ScreenContainer className="gap-8">
      <TitleHeader title="Notifications" />
      <LoginOTP />
      <Reminders />
      <Promotions />
    </ScreenContainer>
  );
}
