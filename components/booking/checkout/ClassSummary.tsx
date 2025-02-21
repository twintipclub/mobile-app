import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useBooking } from "@/store/booking-context";
import { ArrowRightBlackIcon } from "@/constants/icons";

const ClassSummary = () => {
  const { bookedSessions } = useBooking();

  const groupedSessions = bookedSessions.reduce(
    (acc: { [key: string]: any }, session) => {
      const key = session.title;
      if (!acc[key]) {
        acc[key] = {
          title: session.title,
          quantity: 0,
          price: session.price,
          totalPrice: 0,
          timing: session.timing,
        };
      }
      acc[key].quantity += 1;
      acc[key].totalPrice += session.price;
      acc[key].timing =
        acc[key].timing === "Full Day" || session.timing === "Full Day"
          ? "Full Day"
          : acc[key].timing !== session.timing
            ? `${acc[key].timing} & ${session.timing}`
            : acc[key].timing;
      return acc;
    },
    {},
  );

  console.log(groupedSessions);

  const items = Object.values(groupedSessions);
  const discount = -50;
  const total =
    bookedSessions.reduce((sum, session) => sum + session.price, 0) + discount;

  return (
    <View className="p-4 bg-white">
      <View className="flex flex-row justify-between items-center">
        <Text className="text-black text-xl font-roboto-700 mb-4">
          Classes summary
        </Text>
        <Pressable
          onPress={() => router.push("/booking/booking-summary")}
          className="flex flex-row items-center gap-2"
        >
          <Text className="text-base font-medium font-roboto-500 tracking-wide">
            Edit
          </Text>
          <ArrowRightBlackIcon />
        </Pressable>
      </View>
      {items.map((item, index) => (
        <View
          key={index}
          className="flex flex-row justify-between items-start mb-4"
        >
          <View>
            <View className="flex flex-row items-center gap-4 mb-1">
              <Text className="text-black text-base font-roboto-700">
                {item.quantity}x
              </Text>
              <Text className="text-black text-base font-roboto-700">
                {item.title}
              </Text>
            </View>
            <Text className="text-gray-500 text-sm font-roboto-400 ms-[2.125rem]">
              {item.timing} Weekend Sessions
            </Text>
          </View>
          <Text className="text-black text-base font-roboto-500">
            ${item.totalPrice}
          </Text>
        </View>
      ))}
      <View className="flex flex-row justify-between items-start mb-4">
        <View>
          <Text className="text-black text-base font-roboto-700">Discount</Text>
          <Text className="text-gray-500 text-sm font-roboto-400">
            Promo code
          </Text>
        </View>
        <Text className="text-red-500 text-base font-roboto-500">
          ${discount}
        </Text>
      </View>
      <View className="h-px bg-gray-300 mb-4" />
      <View className="flex flex-row justify-between items-start">
        <Text className="text-black text-lg font-roboto-700">Total</Text>
        <Text className="text-black text-lg font-roboto-700">${total}</Text>
      </View>
    </View>
  );
};

export default ClassSummary;
