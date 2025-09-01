import React, { useCallback, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import PaymentMethod from "@/components/booking/checkout/Modals/PaymentMethod/PaymentMethod";

interface SummaryFooterProps {
  total?: number;
  bookingId?: number;
  instructorNote?: string; // Total amount to display on the button
}

const SummaryFooter: React.FC<SummaryFooterProps> = ({
  total = 300,
  bookingId,
  instructorNote,
}) => {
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
    <View className="bg-gray-100 py-4 px-6 border-t border-gray-300 mb-4">
      {/* Add Payment Method Row */}
      <View className="flex flex-row justify-between items-center mb-4">
        <View className="flex flex-row items-center">
          <Ionicons name="card-outline" size={20} color="#0471af" />
          <Text className="ml-2 text-black text-base font-roboto-500">
            Add payment method
          </Text>
        </View>
        <Pressable onPress={openActionSheet}>
          <Text className="text-black text-base font-roboto-700">Add</Text>
        </Pressable>
      </View>

      {/* Payment Button */}
      <Pressable
        className="bg-[#0471af] rounded-full py-4"
        style={{ alignItems: "center" }}
        onPress={openActionSheet}
      >
        <Text className="text-white text-base font-roboto-700">
          Add Payment method and pay ${total}
        </Text>
      </Pressable>
      <PaymentMethod
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        handleClose={closeActionSheet}
        bookingId={bookingId}
        instructorNote={instructorNote}
      />
    </View>
  );
};

export default SummaryFooter;
