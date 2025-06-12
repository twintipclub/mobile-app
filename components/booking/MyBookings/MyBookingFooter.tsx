import { useState } from "react";
import { View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import Avatar from "@/components/common/Avatar";
import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import Loading from "@/components/ui/Loading";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";

type BookingType = "Group" | "Private";

interface MyBookingFooterProps {
  setBookingsType: (type: BookingType) => void;
  bookingsType: BookingType;
}
function MyBookingFooter({
  bookingsType,
  setBookingsType,
}: MyBookingFooterProps) {
  const [bookingType, setBookingType] = useState<BookingType>("Group");
  // const { user } = useUser();
  const { data: children, isLoading } = useApiQuery(["children"], getChildren);

  const handleOptionChange = (option: BookingType) => {
    const bookingType = option as BookingType;
    setBookingType(bookingType);
    setBookingsType(bookingType);
  };

  return (
    <View className="flex-row gap-2 items-center">
      <View className="h-full flex-row items-center gap-1 rounded-full bg-[#E7E7E7] p-1 min-w-10">
        {isLoading ? (
          <Loading size="small" />
        ) : (
          <>
            {!!children?.at(0) && (
              <Avatar
                size={32}
                source={getAvatarImage(children.at(0)?.avatar)}
              />
            )}
            {!!children?.at(1) && (
              <Avatar
                size={34}
                source={getAvatarImage(children.at(1)?.avatar)}
                className="border-white border-2 -ms-3"
              />
            )}
          </>
        )}
      </View>

      <ToggleButtonsGroup
        value={bookingType}
        onValueChange={(value) => handleOptionChange(value as BookingType)}
        items={TOGGLE_BUTTONS_ITEMS}
        containerClassName="flex-1 gap-0"
        className="flex-1"
      />
    </View>
  );
}

export default MyBookingFooter;

const TOGGLE_BUTTONS_ITEMS = [
  { label: "Group classes", value: "Group" },
  { label: "Private Class", value: "Private" },
];
