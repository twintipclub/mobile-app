import React from "react";
import { FlatList } from "react-native";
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

  // if (isChildrenLoading) return <Loading />;
  // if (isChildrenError) return <Error />;
  // if (!children || children.length === 0)
  //   return <NoData />;

  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  if (!data || data.length === 0)
    return <NoSessions showGoToAvailability={false} />;
  // get bookable slots by search query
  // const bookableSlotsBySearch = useApiQuery(
  //   ["bookable-slots-by-search", selectedDate.toString(), searchQuery ?? ""],
  //   () =>
  //     getBookableSlotsBySearch({
  //       date: selectedDate.format("YYYY-MM-DD"),
  //       searchParam: searchQuery ?? "",
  //     }),
  // );

  // console.log("bookableSlotsBySearch", bookableSlotsBySearch.data);

  // if (bookableSlotsBySearch.isLoading) return <Loading />;

  // if (!bookableSlotsBySearch.data || bookableSlotsBySearch.isError)
  // return <Error />;

  const bookableSlots: Booking[] = data.map((slot) => ({
    id: slot.id as string,
    title: slot.title as string,
    timing: slot.timing,
    price: slot.price as number,
    instructorName: slot.instructorName,
    instructorLanguages: slot.instructorLanguages,
    slope: slot.slope as string,
    level: slot.level as string,
    instructorImage: slot.instructorImage,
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
  }));

  // const bookableSlotsFromSearch: Booking[] = bookableSlotsBySearch.data.map(
  //   (slot) => ({
  //     id: slot.id as string,
  //     title: slot.title as string,
  //     timing: slot.timing,
  //     price: slot.price as number,
  //     instructorName: slot.instructorName,
  //     instructorLanguages: slot.instructorLanguages,
  //     slope: slot.slope as string,
  //     level: slot.level as string,
  //     instructorImage: slot.instructorImage,
  //     locations: slot.locations,
  //     locationsId: slot.locationsId,
  //     instructorAVGRate: slot.instructorAVGRate,
  //     coachId: slot.coachId,
  //     numberOfSpots: slot.numberOfSpots,
  //     type: slot.type,
  //     date: slot.date,
  //     startTime: slot.startTime,
  //     endTime: slot.endTime,
  //     schedule: slot.schedule,
  //   }),
  // );

  // const slotsToRender =
  //   bookableSlotsFromSearch.length > 0
  //     ? bookableSlotsFromSearch
  //     : bookableSlots;

  const slotsToRender = bookableSlots;

  console.log("bookableSlots", bookableSlots);
  // console.log("bookableSlotsFromSearch", bookableSlotsFromSearch);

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
            onSelectTiming={(timing, price, selectedChildren) =>
              addSession(item, timing, price, selectedChildren)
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
