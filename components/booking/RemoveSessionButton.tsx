import { Pressable, Text } from "react-native";
import { useBooking } from "@/store/booking-context";
import { CancelBookingIcon } from "@/constants/icons";

type RemoveSessionButtonProps = {
  sessionId: string;
};

function RemoveSessionButton({ sessionId }: RemoveSessionButtonProps) {
  const { removeSession } = useBooking();

  const handleRemoveSession = () => {
    removeSession(sessionId);
  };

  return (
    <Pressable
      onPress={handleRemoveSession}
      className="flex flex-row items-center gap-4"
    >
      <CancelBookingIcon />
      <Text>Remove</Text>
    </Pressable>
  );
}

export default RemoveSessionButton;
