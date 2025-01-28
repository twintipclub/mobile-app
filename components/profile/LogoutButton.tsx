import { router } from "expo-router";
import Button from "@/components/ui/Button";
import { logout } from "@/services/auth/logout";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";

export default function LogoutButton() {
  const { resetUser } = useUser();
  const { mutate: logoutUser } = useApiMutation({
    mutationKey: ["logout"],
    mutationFn: logout,
  });

  const onLogout = () => {
    logoutUser(
      {},
      {
        onSuccess: () => {
          resetUser();
          router.replace("/");
        },
        onError: (error) => {
          console.error("Failed to logout:", error);
        },
      },
    );
  };

  return (
    <Button
      mode="outlined"
      containerClassName="bg-transparent"
      textColor="#000"
      onPress={onLogout}
    >
      Logout
    </Button>
  );
}
