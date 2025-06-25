import { ScrollView, View } from "react-native";
import { NotificationsSettings } from "@/lib/mappers/notifications/NotificationsSettings";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import LoginOTP from "@/components/profile/notifications/LoginOTP";
import Promotions from "@/components/profile/notifications/Promotions";
import Reminders from "@/components/profile/notifications/Reminders";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
// import NoData from "@/components/ui/NoData";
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
  if (isError) return <Error />;

  // if (!data) return <NoData />;

  const handleSubmit = (values: NotificationsSettings) => {
    mutate(values, {
      onError: (error) => {
        console.error("Error updating notification settings:", error);
        Toast.show("Failed to update settings. Please try again.", {
          duration: Toast.durations.LONG,
          position: Toast.positions.BOTTOM,
          backgroundColor: "red",
          textColor: "white",
        });
      },
      onSuccess: () => {
        Toast.show("Notification settings updated successfully", {
          duration: Toast.durations.LONG,
          position: Toast.positions.BOTTOM,
          backgroundColor: "green",
          textColor: "white",
        });
      },
    });
  };

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <TitleHeader title="Notifications" />
        <Formik
          initialValues={
            data
              ? data
              : {
                  loginSms: false,
                  loginEmail: false,
                  smsReminders: false,
                  emailReminders: false,
                  pushNotificationReminders: false,
                  smsPromotions: false,
                  emailPromotions: false,
                  pushNotificationPromotions: false,
                }
          }
          enableReinitialize
          onSubmit={handleSubmit}
        >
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
