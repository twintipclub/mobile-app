import React from "react";
import { FlatList } from "react-native";
import { convertHoursTo12 } from "@/lib/convertHoursTo12";
import { convertTimeToAMOrPM } from "@/lib/convertTimeToAMOrPM";
import { Dayjs } from "dayjs";
import { BookingCard as ChildBookingCard } from "@/components/booking/parent&child/BookingCard/(child)/BookingCard";
import { PrivateBookingCard as ChildPrivateBookingCard } from "@/components/booking/parent&child/BookingCard/(child)/PrivateBookingCard";
import { BookingCard as ParentBookingCard } from "@/components/booking/parent&child/BookingCard/(parent)/BookingCard";
import { PrivateBookingCard as ParentPrivateBookingCard } from "@/components/booking/parent&child/BookingCard/(parent)/PrivateBookingCard";
import { Booking } from "@/components/booking/parent&child/booking-types";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import NoSessions from "../NoSessions";
import { getBookableSlots } from "@/services/booking/getBookableSlots";
import { getBookableSlotsBySearch } from "@/services/booking/getBookableSlotsBySearch";
import { getChildren } from "@/services/child/getChildren";
import {
  getMyBookings,
  getMyBookingsUpdated,
} from "@/services/profile/getMyBookings";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";

const CardComponentMap = {
  user: {
    Group: ParentBookingCard,
    Private: ParentPrivateBookingCard,
  },
  athlete: {
    Group: ChildBookingCard,
    Private: ChildPrivateBookingCard,
  },
};

const BookingList = ({
  isSummary,
  searchQuery,
  selectedDate,
}: {
  isSummary?: boolean;
  searchQuery?: string;
  selectedDate: Dayjs;
}) => {
  const {
    addSession,
    isBookingSelected,
    getSelectedTiming,
    bookingType,
    bookedSessions,
  } = useBooking();
  console.log("bookedSessions", bookedSessions);
  const { user } = useUser();
  const {
    data: children,
    isLoading: isChildrenLoading,
    isError: isChildrenError,
  } = useApiQuery(["children"], getChildren);

  // Select the CardComponent using bracket notation
  const CardComponent =
    user?.role &&
    user.role !== "coach" &&
    CardComponentMap[user.role][bookingType];

  const { data, isLoading, isError } = useApiQuery(
    ["bookable-slots", selectedDate.toString(), bookingType],
    () =>
      getBookableSlots({
        date: selectedDate.format("YYYY-MM-DD"),
        type: bookingType.toLocaleLowerCase(),
        searchParam: searchQuery ?? "",
      }),
  );

  const { data: myBookingsData } = useApiQuery(["my-bookings"], () =>
    getMyBookingsUpdated(),
  );
  const fulfilledSlotIds =
    myBookingsData?.data
      ?.filter((booking) => booking.attributes.status === "fulfilled")
      .flatMap((booking) =>
        booking.relationships.schedules.map(
          (schedule) => schedule.relationships.slot.id,
        ),
      ) || [];
  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  if (!data || data.length === 0)
    return <NoSessions showGoToAvailability={false} />;

  const bookableSlots: Booking[] = data.map((slot) => {
    const isBooked = fulfilledSlotIds.includes(Number(slot.id));
    return {
      id: slot.id as string,
      title: slot.title as string,
      timing: `${convertHoursTo12(slot.startTime?.toString() ?? "")} - ${convertHoursTo12(slot.endTime?.toString() ?? "")}`,
      price: slot.price as number,
      instructorName: slot.instructorName,
      instructorLanguages: slot.instructorLanguages,
      slope: slot.slope as string,
      level: slot.level as string,
      instructorImage: slot.instructorAVGRate as AvatarURLs | undefined,
      locations: slot.locations,
      locationsId: slot.locationsId,
      instructorAVGRate: slot.instructorAVGRate,
      coachId: slot.coachId,
      numberOfSpots: slot.numberOfSpots,
      type: slot.type,
      date: slot.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      schedule: slot.schedule,
      isBooked: isBooked,
    };
  });

  console.log("data of original bookable slots", data.length);
  console.log("fulfilledSlotIds", fulfilledSlotIds.length);
  console.log("bookableSlots slots length", bookableSlots.length);
  // console.log("bookableSlots data ", bookableSlots);

  const AllSlotsToRender = bookableSlots;

  // console.log("bookableSlots", bookableSlots);
  // console.log("bookableSlotsFromSearch", bookableSlotsFromSearch);

  const ChildrenSlotsToRender = bookableSlots.filter(
    (slot) => slot.isBooked === true,
  );

  // console.log("preperedData", ChildrenSlotsToRender);

  const slotsToRender =
    user?.role === "athlete" ? ChildrenSlotsToRender : AllSlotsToRender;

  // console.log("AllSlotsToRender",AllSlotsToRender);

  return slotsToRender.length > 0 ? (
    <FlatList
      data={slotsToRender}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{
        padding: isSummary ? 0 : 16,
        paddingBottom: isSummary ? 75 : 0,
      }}
      renderItem={({ item }) => {
        if (!CardComponent) return null;
        return (
          <CardComponent
            booking={item}
            isSelected={isBookingSelected(item.id)}
            selectedTiming={getSelectedTiming(item.id)}
            // @ts-ignore
            onSelectTiming={(timing, price, selectedChildren, meetupPoint) =>
              addSession(item, timing, price, selectedChildren, meetupPoint)
            }
            children={children || []}
            isSummary={isSummary}
          />
        );
      }}
    />
  ) : (
    <NoSessions showGoToAvailability={false} />
  );
};

export default BookingList;
