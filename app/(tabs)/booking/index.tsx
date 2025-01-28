import ParentChildBooking from "@/components/booking/parent&child";
import TeacherBooking from "@/components/booking/teacher";
import { useUser } from "@/store/user-context";

const BOOKING_MAP = {
  user: <ParentChildBooking />,
  athlete: <ParentChildBooking />,
  coach: <TeacherBooking />,
};

const Booking = () => {
  const { user } = useUser();
  return user && BOOKING_MAP[user?.role];
};

export default Booking;
