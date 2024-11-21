import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import ProfileInfo from "@/components/common/ProfileInfo";
import { profileImage } from "@/constants/assets";
import { CheckMarkIcon } from "@/constants/icons";

interface BookingCardProps {
  title: string;
  timing: string;
  price: number;
  instructorName: string;
  instructorLanguages: string[];
  onSelectTiming?: (timing: "Full Day" | "Morning" | "Afternoon") => void;
}

const BookingCard: React.FC<BookingCardProps> = ({
  title,
  timing,
  price,
  instructorName,
  instructorLanguages,
  onSelectTiming,
}) => {
  const [selectedTiming, setSelectedTiming] = useState<string | null>(null);
  const timingOptions = ["Full Day", "Morning", "Afternoon"];

  const handleTimingSelect = (option: "Full Day" | "Morning" | "Afternoon") => {
    setSelectedTiming(option);
    onSelectTiming?.(option);
  };

  return (
    <View
      className={`relative mb-4 rounded-3xl p-6 ${
        selectedTiming ? "bg-[#a5d4ef]" : "bg-white"
      }`}
    >
      {/* "Added" Badge */}
      {selectedTiming && (
        <View className="absolute right-4 top-4 rounded-full bg-white px-4 py-2">
          <Text className="font-medium font-roboto-500 text-black">Added</Text>
        </View>
      )}

      {/* Header */}
      <View className="space-y-1">
        <Text className="text-2xl font-roboto-700 font-bold text-black">
          {title}
        </Text>
        <Text className="text-base font-roboto-400 text-black">
          {timing} - Starting ${price}
        </Text>
      </View>

      {/* Instructor Info */}
      <View className="mt-4">
        <ProfileInfo
          info={{
            name: instructorName,
            avatarUrl: profileImage,
            specialty: instructorLanguages.join(" and "),
          }}
        />
      </View>

      {/* Divider */}
      <View className="my-6 h-[1px] bg-gray-200" />

      {/* Timing Options */}
      <View className="flex-row gap-3">
        {timingOptions.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() =>
              handleTimingSelect(option as "Full Day" | "Morning" | "Afternoon")
            }
            className={`w-fit flex-row items-center gap-2 rounded-xl px-4 py-3 ${
              selectedTiming === option ? "bg-[#0471af]" : "bg-gray-100"
            }`}
          >
            {/* Checkmark Icon */}
            {selectedTiming === option && <CheckMarkIcon />}
            <Text
              className={`text-center text-base font-roboto-500 font-medium ${
                selectedTiming === option ? "text-white" : "text-black"
              }`}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default BookingCard;
