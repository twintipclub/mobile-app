import React from "react";
import { Text, View } from "react-native";

const ClassSummary = () => {
  const items = [
    {
      id: 1,
      quantity: 2,
      title: "Alpine Ski Group classes",
      description: "Full Day Weekend Sessions",
      price: 200,
    },
    {
      id: 2,
      quantity: 2,
      title: "Freestyle Ski Group classes",
      description: "Half Day Weekend Sessions",
      price: 200,
    },
  ];

  const discount = -50;
  const total =
    items.reduce((sum, item) => sum + item.price * item.quantity, 0) + discount;

  return (
    <View className="p-4 bg-white ">
      <Text className="text-black text-xl font-roboto-700 mb-4">
        Classes summary
      </Text>
      {items.map((item) => (
        <View
          key={item.id}
          className="flex flex-row justify-between items-start mb-4"
        >
          <View>
            <Text className="text-black text-base font-roboto-700">
              {item.quantity}x {item.title}
            </Text>
            <Text className="text-gray-500 text-sm font-roboto-400">
              {item.description}
            </Text>
          </View>
          <Text className="text-black text-base font-roboto-500">
            ${item.price * item.quantity}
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
