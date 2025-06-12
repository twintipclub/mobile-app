import React from "react";
import { Text, View } from "react-native";
import { ACtiveBooking } from "@/lib/mappers/booking/mapActiveBookingResponseToActiveBooking";
import { ClassIcon, InstructorIcon, MeetingPointIcon } from "@/constants/icons";

const BookingSchedule = ({
  activeBooking,
  isFuture = false,
}: {
  activeBooking: ACtiveBooking;
  isFuture?: boolean;
}) => {
  return (
    <View className="w-full rounded-lg bg-white p-4 shadow-md">
      <View className="mb-4 flex items-start">
        <Text className="mb-1 text-lg font-roboto-500 font-medium tracking-tight text-black">
          {/* {activeBooking.day} */}
          {isFuture ? "Tomorrow" : "Last Session"}
        </Text>
        <View className="mt-2 w-full flex-row items-center justify-between gap-4">
          <Text className="text-3xl font-roboto-700 font-bold tracking-tight text-black">
            {/* {activeBooking.startTime} */}
            8:00 AM
          </Text>
          <View className="mx-2 h-0.5 flex-1 bg-[#d9d9d9]" />
          <Text className="text-3xl font-roboto-700 font-bold tracking-tight text-black">
            {/* {activeBooking.endTime} */}
            4:00 PM
          </Text>
        </View>
      </View>

      <View className="mb-4 border-b border-gray-300" />

      <View className="flex-row items-center justify-between">
        <View className="flex items-center">
          <MeetingPointIcon />
          <Text className="text-xs font-roboto-400 tracking-tight text-black">
            Meeting point
          </Text>
          <Text className="text-lg font-roboto-700 font-bold tracking-tight text-black">
            {/* {activeBooking.meetPoint} */}
            Refuge
          </Text>
        </View>

        <View className={`h-8 w-px bg-[#cccccc]`} />

        <View className="flex items-center px-4">
          <InstructorIcon />
          <Text className="text-xs font-roboto-400 tracking-tight text-black">
            Instructor
          </Text>
          <Text className="text-lg font-bold font-roboto-700 tracking-tight text-black">
            {/* {activeBooking.instructor} */}
            Charbel
          </Text>
        </View>

        <View className={`h-8 w-px bg-[#cccccc]`} />

        <View className="flex items-center px-4">
          <ClassIcon />
          <Text className="text-xs font-roboto-400 tracking-tight text-black">
            Class
          </Text>
          <Text className="text-lg font-bold font-roboto-700 tracking-tight text-black">
            {/* {activeBooking.type} */}
            Private
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BookingSchedule;
