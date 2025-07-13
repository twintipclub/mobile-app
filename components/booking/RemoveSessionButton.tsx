import { Pressable, Text } from "react-native";
import { deleteScheduledSlot } from "@/services/booking/deleteScheduledSlot";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useBooking } from "@/store/booking-context";
import { CancelBookingIcon } from "@/constants/icons";

type RemoveSessionButtonProps = {
  sessionId: string;
  scheduleId: string;
};

function RemoveSessionButton({
  sessionId,
  scheduleId,
}: RemoveSessionButtonProps) {
  const { removeSession } = useBooking();

  const { mutate } = useApiMutation({
    mutationKey: ["delete-Scheduled-Slot"],
    mutationFn: deleteScheduledSlot,
  });
  const handleRemoveSession = () => {
    // removeSession(sessionId);
    mutate(
      {
        scheduleId: scheduleId,
      },
      {
        onError: (error) => {
          console.log("some thing went wrong in deleting slot", error);
        },
        onSuccess: () => {
          console.log("deleted successfully");
        },
      },
    );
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
