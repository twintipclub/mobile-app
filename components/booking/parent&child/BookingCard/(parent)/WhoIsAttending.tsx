import { Link } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import Avatar from "@/components/common/Avatar";
import { Booking } from "../../booking-types";
import { useUser } from "@/store/user-context";
import { CheckMarkIcon, PlusIcon } from "@/constants/icons";

type WhoIsAttendingProps = {
  booking: Booking;
  isPaid: boolean;
  isModifying: boolean;
  selectedChildren: Partial<ChildUser>[];
  price: number;
  addChildrenToSession: (
    booking: Booking,
    child: Partial<ChildUser>,
    price: number,
    meetupPoint?: string,
  ) => void;
  children: Partial<ChildUser>[];
  isSummary?: boolean;
  meetupPoint?: string;
};

function WhoIsAttending({
  booking,
  isPaid,
  isModifying,
  selectedChildren,
  addChildrenToSession,
  children,
  isSummary,
  price,
  meetupPoint,
}: WhoIsAttendingProps) {
  const { user } = useUser();
  return (
    <View className={`gap-2 ${isPaid && !isModifying ? "opacity-40" : ""}`}>
      <Text className="text-[16px] font-bold font-roboto-700">
        Who will attend
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexDirection: "row",
          gap: 12,
        }}
      >
        {user?.id && (
          <TouchableOpacity
            onPress={() =>
              addChildrenToSession(
                booking,
                user as Partial<ChildUser>,
                price,
                meetupPoint,
              )
            }
            className={`w-fit flex-row items-center gap-2 rounded-full py-1 pl-1 pr-4 ${
              selectedChildren.find((c) => c.id === user.id)
                ? "bg-[#0471af]"
                : isSummary
                  ? "bg-white"
                  : "bg-gray-100"
            }`}
          >
            <Avatar source={getAvatarImage(user.avatar)} size={32} />
            <Text
              className={`text-center text-base font-roboto-500 font-medium ${
                selectedChildren.find((c) => c.id === user.id)
                  ? "text-white"
                  : "text-black"
              }`}
            >
              Me
            </Text>
            {selectedChildren.find((c) => c.id === user.id) && (
              <CheckMarkIcon />
            )}
          </TouchableOpacity>
        )}

        {children.length > 0 &&
          children.map((child) => (
            <TouchableOpacity
              key={child.id}
              onPress={() =>
                child.id && addChildrenToSession(booking, child, price)
              }
              className={`w-fit flex-row items-center gap-2 rounded-full py-1 pl-1 pr-4 ${
                child.id && selectedChildren.find((c) => c.id === child.id)
                  ? "bg-[#0471af]"
                  : isSummary
                    ? "bg-white"
                    : "bg-gray-100"
              }`}
            >
              <Avatar source={getAvatarImage(child.avatar)} size={32} />
              <Text
                className={`text-center text-base font-roboto-500 font-medium ${
                  child.id && selectedChildren.find((c) => c.id === child.id)
                    ? "text-white"
                    : "text-black"
                }`}
              >
                {child.firstName}
              </Text>
              {child.id && selectedChildren.find((c) => c.id === child.id) && (
                <CheckMarkIcon />
              )}
            </TouchableOpacity>
          ))}

        {/* ➕ Add Guest */}
        {(isModifying || !isPaid) && (
          <TouchableOpacity className="w-fit justify-center items-center rounded-full py-1 pl-2 pr-4 bg-gray-100">
            <Link href="/booking/add-guest">
              <View className="flex flex-row items-center gap-2">
                <PlusIcon />
                <Text className="text-center text-base font-roboto-500 font-medium text-black">
                  Add Guest
                </Text>
              </View>
            </Link>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

export default WhoIsAttending;
