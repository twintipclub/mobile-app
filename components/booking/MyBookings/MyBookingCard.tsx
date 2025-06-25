import { Link } from "expo-router";
import { Text, View } from "react-native";
import { Image } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import Avatar from "@/components/common/Avatar";
import { MyBooking } from "./MyBookings";
import { LandScapIcon } from "@/constants/icons";

type MyBookingCardProps = {
  data: MyBooking;
};

function MyBookingCard({ data }: MyBookingCardProps) {
  // console.log("data.coach.id",data.coach.id)
  return (
    <View className="p-4 rounded-xl bg-[#F5F5F5]">
      <View className="flex-row justify-between items-center gap-2">
        <Text className="text-xl font-bold font-roboto-700">{data.label}</Text>
        {/* <Text className="text-xl font-bold font-roboto-700">{data.class}</Text> */}
        <View className="h-full flex-row items-center gap-1 rounded-full bg-[#E7E7E7] p-1">
          {!!data.children?.at(0) && (
            <Avatar
              size={32}
              source={getAvatarImage(data.children.at(0)?.avatar)}
            />
          )}
          {!!data.children?.at(1) && (
            <Avatar
              size={34}
              source={getAvatarImage(data.children.at(1)?.avatar)}
              className="border-white border-2 -ms-3"
            />
          )}
        </View>
      </View>

      <View className="gap-1 mb-4">
        <Text className="text-sm text-black font-normal tracking-wide">
          {data.time} -{" "}
          <Text className="font-medium text-sm font-roboto-500">
            Level {data.level}
          </Text>
        </Text>
        <View className="flex flex-row gap-2 items-center mt-2">
          <LandScapIcon />
          <Text className="text-base font-bold font-roboto-700">
            {data.location}
          </Text>
        </View>
      </View>

      <Link
        // #TODO send The REal ID of Coach
        href={{
          pathname: "/user/[id]",
          params: { id: "1", isTeacher: "true" },
        }}
      >
        <View className="flex-row gap-2">
          <Avatar size={32} source={data.coach.avatar} />
          <View>
            <Text className="text-sm font-roboto-700 font-bold">
              {data.coach.firstName} {data.coach.lastName}
            </Text>
            <Text className="text-sm font-roboto-500 font-medium">
              {data.coach.languages}
            </Text>
          </View>
        </View>
      </Link>
    </View>
  );
}

export default MyBookingCard;
