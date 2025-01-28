import { ScrollView, View } from "react-native";
import { NotificationsSettings } from "@/lib/mappers/notifications/NotificationsSettings";
import { Formik } from "formik";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import LoginOTP from "@/components/profile/notifications/LoginOTP";
import Promotions from "@/components/profile/notifications/Promotions";
import Reminders from "@/components/profile/notifications/Reminders";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import { getNotificationsSettings } from "@/services/notifications/settings/getNotificationsSettings";
import { updateNotificationsSettings } from "@/services/notifications/settings/updateNotificationsSettings";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";

export default function NotificationsSettingsScreen() {
  const { data, isError, isLoading } = useApiQuery(
    ["notification-settings"],
    getNotificationsSettings,
  );
  const { mutate } = useApiMutation({
    mutationKey: ["update-notification-settings"],
    mutationFn: updateNotificationsSettings,
  });

  if (isLoading) return <Loading />;

  if (!data || isError) return <Error />;

  const handleSubmit = (values: NotificationsSettings) => {
    mutate(values);
  };

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <TitleHeader title="Notifications" />
        <Formik initialValues={data} enableReinitialize onSubmit={handleSubmit}>
          <View className="flex gap-8">
            <LoginOTP />
            <Reminders />
            <Promotions />
          </View>
        </Formik>
      </ScreenContainer>
    </ScrollView>
  );
}
