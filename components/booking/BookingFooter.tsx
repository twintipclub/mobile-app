import React, { useCallback, useRef, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import StudentsSheet from "@/components/booking/StudentsSheet";
import { profileImage } from "@/constants/assets";
import { PlusIcon } from "@/constants/icons";

interface ToggleButtonProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

const ToggleButton: React.FC<ToggleButtonProps> = ({
  label,
  isSelected,
  onPress,
}) => (
  <TouchableOpacity
    onPress={onPress}
    className={`flex-1 rounded-full px-4 py-2 ${isSelected ? "bg-[#a5d4ef]" : ""}`}
  >
    <Text
      className={`text-center text-base font-roboto-500 font-medium ${isSelected ? "text-black" : "text-gray-700"}`}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const BookingFooter: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState("Group classes");
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const openActionSheet = () => {
    BottomSheetModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const closeActionSheet = () => {
    BottomSheetModalRef.current?.close();
  };

  return (
    <>
      <View className="flex-row items-center gap-3 rounded-full p-4">
        {/* Instructor Avatar and Add Button */}
        <View className="w-24 flex-row items-center gap-1 rounded-full bg-gray-200 p-1">
          <Image
            source={{ uri: profileImage }}
            className="h-8 w-8 rounded-full"
          />
          <TouchableOpacity
            onPress={openActionSheet}
            className="rounded-full bg-white p-1"
          >
            <PlusIcon width={20} height={20} />
          </TouchableOpacity>
        </View>

        {/* Toggle Options */}
        <View className="flex-1 flex-row items-center gap-2 rounded-full bg-gray-200 p-1">
          <ToggleButton
            label="Group classes"
            isSelected={selectedOption === "Group classes"}
            onPress={() => setSelectedOption("Group classes")}
          />
          <ToggleButton
            label="Private Class"
            isSelected={selectedOption === "Private Class"}
            onPress={() => setSelectedOption("Private Class")}
          />
        </View>
      </View>
      <StudentsSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        handleClose={closeActionSheet}
      />
    </>
  );
};

export default BookingFooter;
