import React, { RefObject, useCallback, useRef } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import CardDetails from "@/components/booking/checkout/Modals/CardDetails/CardDetails";
import SheetHeader from "@/components/booking/checkout/Modals/PaymentMethod/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import TwinButton from "@/components/common/TwinButton";
import LinkItem from "@/components/home/LinkItem";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
import { CreditCardIcon, StoreIcon } from "@/constants/icons";

interface PaymentMethodSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

const PaymentMethod: React.FC<PaymentMethodSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  const { markSessionsAsPaid } = useBooking();
  const { creditCard, setCreditCard } = useUser();

  const InnerBottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const InnerHandleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const InnerOpenActionSheet = () => {
    handleClose();
    InnerBottomSheetModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const InnerCloseActionSheet = () => {
    InnerBottomSheetModalRef.current?.close();
  };

  const handleSubmit = () => {
    return new Promise((resolve, reject) => {
      try {
        markSessionsAsPaid();
        handleClose();
        router.replace("/successful");
        resolve(); // Resolve the promise after successful execution
      } catch (error) {
        reject(error); // Reject if any of the functions throw an error
      }
    });
  };

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
    >
      <SheetHeader onClose={handleClose} />
      {creditCard && (
        <>
          <Text className="text-black text-xl font-roboto-700 pl-4 pt-4">
            Saved Payment method
          </Text>
          <View className="rounded-xl bg-[#f5f5f5] p-4 mt-4">
            <LinkItem
              title={"Visa card ending 5***24"}
              icon={<CreditCardIcon />}
              onPress={handleSubmit}
            />
          </View>
        </>
      )}

      {creditCard && (
        <Text className="text-black text-xl font-roboto-700 pl-4 pt-4">
          New payment method
        </Text>
      )}

      <View className="rounded-xl bg-[#f5f5f5] p-4 mt-4 mb-8">
        <LinkItem
          title={"Debit or credit card"}
          icon={<CreditCardIcon />}
          onPress={InnerOpenActionSheet}
        />
        <Divider size={16} />
        <LinkItem
          title={"Pay at venue"}
          icon={<StoreIcon />}
          onPress={InnerOpenActionSheet}
        />
      </View>
      <TwinButton onPress={handleSubmit}>Confirm</TwinButton>
      <CardDetails
        BottomSheetModalRef={InnerBottomSheetModalRef}
        handleSheetChanges={InnerHandleSheetChanges}
        handleClose={InnerCloseActionSheet}
        setCreditCard={setCreditCard}
      />
    </ActionSheet>
  );
};

export default PaymentMethod;
