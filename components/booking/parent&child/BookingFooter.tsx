import React, { useCallback, useRef } from "react";
import { router } from "expo-router";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import AddStudentsSheet from "@/components/booking/parent&child/AddStudents";
import Avatar from "@/components/common/Avatar";
import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import TwinButton from "@/components/common/TwinButton";
import Loading from "@/components/ui/Loading";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
import { PlusIcon } from "@/constants/icons";

// Make sure to import TwinButton

type Option = "Group" | "Private";

const EmptyFooter: React.FC = () => {
  const { setBookingType, bookingType } = useBooking();
  const { user } = useUser();
  const {
    data: children,
    isLoading,
    isError,
  } = useApiQuery(["children"], getChildren(user?.id as number));

  const handleOptionChange = (option: Option) => {
    setBookingType(option);
  };

  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  const openActionSheet = () => {
    BottomSheetModalRef.current?.present();
  };

  const closeActionSheet = () => {
    BottomSheetModalRef.current?.close();
  };

  return (
    <>
      <View className="flex-row items-center gap-3 rounded-full p-4">
        <View className="h-full flex-row items-center gap-1 rounded-full bg-gray-200 p-1">
          {isLoading ? (
            <Loading size="small" />
          ) : (
            <>
              {!!children?.at(0) && (
                <Avatar
                  size={32}
                  source={getAvatarImage(children.at(0)?.avatar)}
                />
              )}
              {!!children?.at(1) && (
                <Avatar
                  size={34}
                  source={getAvatarImage(children.at(1)?.avatar)}
                  className="border-white border-2 -ms-3"
                />
              )}
              <TouchableOpacity
                onPress={openActionSheet}
                className="py-1 px-1.5"
              >
                <PlusIcon width={20} height={20} />
              </TouchableOpacity>
            </>
          )}
        </View>

        <ToggleButtonsGroup
          value={bookingType}
          onValueChange={(value: string) => handleOptionChange(value as Option)}
          items={TOGGLE_BUTTONS_ITEMS}
          containerClassName="flex-1 gap-0"
          className="flex-1"
        />
      </View>
      <AddStudentsSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        handleClose={closeActionSheet}
        childrenData={children}
        isError={isError}
      />
    </>
  );
};

const ConfirmFooter: React.FC = () => {
  const { setIsModifying, clearSessions } = useBooking();

  const handleConfirm = () => {
    setIsModifying(false);
    clearSessions();
    // @ts-ignore
    router.push("/successful");
  };

  return (
    <View className="bg-white px-4 pb-4">
      <TwinButton onPress={handleConfirm}>Confirm Change</TwinButton>
    </View>
  );
};

const BasketFooter: React.FC = () => {
  const { getTotalPrice, bookedSessions } = useBooking();

  const handlePress = () => {
    router.push("/checkout");
  };

  return (
    <Pressable
      className="bg-[#0471AF] p-2 gap-4 rounded-3xl mx-4 flex flex-row justify-between items-center"
      onPress={handlePress}
    >
      <View className="flex-row items-center gap-4">
        <View className="bg-[#A5D3EF] rounded-full w-8 h-8 flex justify-center items-center">
          <Text className="text-center text-sm font-medium">
            {bookedSessions.length}
          </Text>
        </View>
        <View>
          <Text className="text-white text-base font-roboto-500 tracking-tight">
            {`Basket: $${getTotalPrice()}`}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const TOGGLE_BUTTONS_ITEMS = [
  { label: "Group classes", value: "Group" },
  { label: "Private Class", value: "Private" },
];

const BookingFooter: React.FC = () => {
  const { bookedSessions, hasFullDayOverlap, isModifying } = useBooking();

  // First check if we're in modifying mode
  if (isModifying) {
    return <ConfirmFooter />;
  }

  // Otherwise, show either EmptyFooter or BasketFooter based on existing conditions
  return (
    <>
      {bookedSessions.length === 0 ||
      bookedSessions.every((session) => session.paid) ||
      hasFullDayOverlap() ? (
        <EmptyFooter />
      ) : (
        <BasketFooter />
      )}
    </>
  );
};

export default BookingFooter;
