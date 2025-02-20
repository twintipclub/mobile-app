import { router } from "expo-router";
import ArrowPressable from "../common/ArrowPressable";
import SectionContainer from "./SectionContainer";
import { CalendarIcon } from "@/constants/icons";

function MyBookingsSection() {
  const handleGoToMyBookings = () => {
    router.push("/profile/my-bookings");
  };

  return (
    <SectionContainer title="Bookings">
      <ArrowPressable
        text="My Bookings"
        Icon={<CalendarIcon />}
        onPress={handleGoToMyBookings}
      />
    </SectionContainer>
  );
}

export default MyBookingsSection;
