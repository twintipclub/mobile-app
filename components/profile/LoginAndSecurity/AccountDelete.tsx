import { router } from "expo-router";
import { Text, View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import { deleteUserAccount } from "@/services/user/deleteAccount/deleteUserAccount";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";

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
        },
        onError: (error) => {
          console.error("Some Thing went Wrong:", error);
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
