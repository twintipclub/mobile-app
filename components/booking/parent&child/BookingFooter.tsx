import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { cn } from "@/lib/cn";
import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import TwinButton from "@/components/common/TwinButton";
import { useBooking } from "@/store/booking-context";

// Make sure to import TwinButton

type Option = "Group" | "Private";

export const EmptyFooter: React.FC<{
  className?: string;
}> = ({ className }) => {
  const { setBookingType, bookingType } = useBooking();

  const handleOptionChange = (option: Option) => {
    setBookingType(option);
  };

  return (
    <View
      className={cn("flex-row items-center gap-3 rounded-full mx-4", className)}
    >
      <ToggleButtonsGroup
        value={bookingType}
        onValueChange={(value: string) => handleOptionChange(value as Option)}
        items={TOGGLE_BUTTONS_ITEMS}
        containerClassName="flex-1 gap-0"
        className="flex-1"
      />
    </View>
  );
};

const ConfirmFooter: React.FC = () => {
  const { setIsModifying, clearSessions } = useBooking();

  const handleConfirm = () => {
    setIsModifying(false);
     clearSessions();
    // @ts-ignore
    router.push({
      pathname: "/(tabs)/booking/successful",
      params: {
        message: "Modification Successful",
        closePath: "/home",
      },
    });
  };

  return (
    <View className="bg-white px-4">
      <TwinButton onPress={handleConfirm}>Confirm Change</TwinButton>
    </View>
  );
};

const BasketFooter: React.FC = () => {
  const { getTotalPrice, bookedSessions } = useBooking();

  const handlePress = () => {
    router.push("/booking/checkout");
  };

  return (
    <Pressable
      className="bg-[#0471AF] py-3 pl-2 pr-4 gap-4 rounded-full mx-4 flex flex-row justify-between items-center"
      onPress={handlePress}
    >
      <View className="flex-row items-center gap-4">
        <View className="bg-[#A5D3EF] rounded-full size-8 flex justify-center items-center">
          <Text className="text-center text-sm font-medium">
            {bookedSessions.length}
          </Text>
        </View>
        <View>
          <Text className="text-white text-base font-roboto-500 tracking-tight">
            {`Basket: $${getTotalPrice()}`}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const TOGGLE_BUTTONS_ITEMS = [
  { label: "Group classes", value: "Group" },
  { label: "Private Class", value: "Private" },
];

const BookingFooter: React.FC = () => {
  const { bookedSessions, hasFullDayOverlap, isModifying, bookingType } =
    useBooking();

  // First check if we're in modifying mode
  // if (isModifying) {
  //   return <ConfirmFooter />;
  // }

  // Otherwise, show either EmptyFooter or BasketFooter based on existing conditions
  return (
    <View
      className={`absolute ${bookingType === "Private" ? "bottom-[10px]" : "bottom-[10px]"} inset-x-0`}
    >
      {isModifying ? (
        <ConfirmFooter />
      ) : bookedSessions.length === 0 ||
        bookedSessions.every((session) => session.paid || session.isPending) ||
        hasFullDayOverlap() ? (
        <EmptyFooter />
      ) : (
        <BasketFooter />
      )}
    </View>
  );
};

export default BookingFooter;
