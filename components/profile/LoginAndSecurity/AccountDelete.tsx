import { router } from "expo-router";
import { Text, View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import { deleteUserAccount } from "@/services/user/deleteAccount/deleteUserAccount";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";
import Toast from "react-native-root-toast";

export default function AccountDelete() {
  const { resetUser } = useUser();
  const { mutate: deleteAccount } = useApiMutation({
    mutationKey: ["delete-user-account"],
    mutationFn: deleteUserAccount,
  });

  const onDeleteUserAccount = () => {
    deleteAccount(
      {},
      {
        onSuccess: () => {
          resetUser();
          router.replace("/");
          Toast.show("Account deleted successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
        },
        onError: (error) => {
          console.error("Some Thing went Wrong:", error);
          Toast.show("Failed to delete account, please try again later", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "red",
            textColor: "white",
          });
        },
      },
    );
  };

  return (
    <View className="gap-4">
      <Text className="text-lg font-bold font-roboto-700 leading-[21px]">
        Account Status
      </Text>

      <ArrowPressable
        text="Delete Account"
        textClassName="text-error-300"
        onPress={onDeleteUserAccount}
      />
    </View>
  );
}
