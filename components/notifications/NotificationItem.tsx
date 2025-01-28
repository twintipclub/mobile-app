import React, { useCallback, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import BookingConfirmationSheet from "@/components/notifications/BookingConfirmationSheet";

interface NotificationItemProps {
  icon: React.ReactNode;
  title: string;
  date: string;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  icon,
  title,
  date,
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
    <>
      <Pressable
        onPress={() => openActionSheet()}
        className={`flex flex-row items-center justify-start gap-4`}
      >
        <View>{icon}</View>
        <View className={`flex-1`}>
          <Text
            className={`mb-1 text-lg font-roboto-700 font-bold leading-5 tracking-tight text-black`}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          <Text
            className={`text-sm font-roboto-500 font-medium text-[#999999]`}
          >
            {date}
          </Text>
        </View>
        <View>
          <FontAwesome name={"chevron-right"} />
        </View>
      </Pressable>
      <BookingConfirmationSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        handleClose={closeActionSheet}
      />
    </>
  );
};

export default NotificationItem;
