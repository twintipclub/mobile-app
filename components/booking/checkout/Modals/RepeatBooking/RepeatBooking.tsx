import React, { RefObject, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import SheetHeader from "@/components/booking/checkout/Modals/RepeatBooking/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import TwinButton from "@/components/common/TwinButton";
import { CheckMarkIcon } from "@/constants/icons";

interface RepeatBookingSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

const RepeatBooking: React.FC<RepeatBookingSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  const timingOptions = ["Next Week", "2 Weeks", "1 Month"];
  const [selectedTiming, setSelectedTiming] = useState<string | null>(null);

  const handleTimingPress = (option: string) => {
    // If the selected option is already selected, unselect it
    // Otherwise, select the new option
    setSelectedTiming((prevTiming) => (prevTiming === option ? null : option));
  };

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
    >
      <SheetHeader onClose={handleClose} />
      <Text className="text-center text-[32px] font-bold font-['Roboto']">
        Repeat Booking
      </Text>
      <View className="p-4 bg-neutral-100 my-8 rounded-xl">
        <View>
          <Text className="text-xl font-bold font-['Roboto'] tracking-tight">
            Alpine Ski
          </Text>
          <Text className="text-sm font-normal font-['Roboto'] tracking-tight">
            8am to 4pm
          </Text>
        </View>
        <View className="h-px bg-gray-300 my-4" />
        <View className="flex flex-row justify-between items-start mb-4">
          <View>
            <Text className="text-base font-roboto-700">
              2x Alpine Ski Group classes
            </Text>
            <Text className="text-gray-500 text-sm font-roboto-400">
              Full Day Weekend Sessions
            </Text>
          </View>
          <Text className="text-base font-roboto-500">${100 * 2}</Text>
        </View>
        <View className="h-px bg-gray-300 mb-4" />
        <View className="flex flex-row justify-between items-start">
          <Text className="text-lg font-roboto-700">Total</Text>
          <Text className="text-lg font-roboto-700">$300</Text>
        </View>
      </View>
      <View className="mt-4 px-4">
        <Text className="text-lg font-roboto-700 mb-4">Frequency</Text>
        <View className="flex-row gap-3">
          {timingOptions.map((option) => (
            <TouchableOpacity
              key={option}
              onPress={() => handleTimingPress(option)}
              className={`w-fit flex-row items-center gap-2 rounded-xl px-4 py-3 ${
                selectedTiming === option ? "bg-[#0471af]" : "bg-gray-100"
              }`}
            >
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
      <View className="mt-auto">
        <TwinButton onPress={handleClose}>Confirm and Book</TwinButton>
      </View>
    </ActionSheet>
  );
};

export default RepeatBooking;
