import React, { RefObject } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-root-toast";
import SheetHeader from "@/components/booking/checkout/Modals/PaymentMethod/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
// import TwinButton from "@/components/common/TwinButton";
import LinkItem from "@/components/home/LinkItem";
import { checkoutBooking } from "@/services/booking/checkoutBooking";
import { getActiveBookingCart } from "@/services/booking/getActiveBookingCart";
import { UpdateBookingNote } from "@/services/booking/updateBookingNote";
import { updateBookingsNote } from "@/services/booking/updateBookingsNote";
import { updatePaymentMethode } from "@/services/booking/updatePaymentMethode";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useBooking } from "@/store/booking-context";
import { useUser } from "@/store/user-context";
import { CreditCardIcon, StoreIcon } from "@/constants/icons";

interface PaymentMethodSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  bookingId?: number;
  instructorNote?: string;
}

const PaymentMethod: React.FC<PaymentMethodSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  bookingId,
  instructorNote,
}) => {
  const { markSessionsAsPaid } = useBooking();
  const { creditCard } = useUser();
  const { clearSessions } = useBooking();
  const queryClient = useQueryClient();

  const { mutate } = useApiMutation({
    mutationKey: ["active-session"],
    mutationFn: getActiveBookingCart,
  });

  const PaymentMutate = useApiMutation({
    mutationKey: ["update-payment"],
    mutationFn: updatePaymentMethode,
  });

  const checkoutMutate = useApiMutation({
    mutationKey: ["booking-checkout"],
    mutationFn: checkoutBooking,
  });

  const noteMutate = useApiMutation({
    mutationKey: ["update-booking-note"],
    mutationFn: UpdateBookingNote,
  });

  const handleNewPayment = () => {
    handleClose();

    mutate(
      {},
      {
        onError: (error: Error) => {
          console.log("Error getting active booking:", error.message);
          Toast.show(
            "Some thing went wrong while getting cart, please try again later",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
        },
        onSuccess: (data: { data: { id: number } }) => {
          const cartId = data.data.id.toString();

          PaymentMutate.mutate(
            { id: cartId, type: "card" },
            {
              onError: (error: Error) => {
                console.log("Error updating payment method:", error.message);
                Toast.show(
                  "Some thing went wrong during payment, please try again later",
                  {
                    duration: Toast.durations.LONG,
                    position: Toast.positions.BOTTOM,
                    backgroundColor: "red",
                    textColor: "white",
                  },
                );
              },
              onSuccess: () => {
                noteMutate.mutate(
                  { notes: instructorNote ?? "" },
                  {
                    onSuccess: () => {},
                    onError: () => {},
                  },
                );
                checkoutMutate.mutate(
                  { id: data.data.id },
                  {
                    onError: (error: Error) => {
                      console.log("Error during checkout:", error.message);
                      Toast.show(
                        "Some thing went wrong during checkout, please try again later",
                        {
                          duration: Toast.durations.LONG,
                          position: Toast.positions.BOTTOM,
                          backgroundColor: "red",
                          textColor: "white",
                        },
                      );
                    },
                    onSuccess: (data) => {
                      const sessionId = data.data.sessionId;
                      console.log("Session ID:", sessionId);
                      console.log("data.data.sessionId:", sessionId);
                      clearSessions();
                      queryClient.invalidateQueries({
                        queryKey: ["bookable-slots"],
                      });
                      router.push({
                        pathname: "/PaymentWebView",
                        params: { sessionId },
                      });
                    },
                  },
                );
              },
            },
          );
        },
      },
    );
  };

  const handleSubmit = () => {
    return new Promise<void>((resolve, reject) => {
      try {
        markSessionsAsPaid();
        handleClose();
        // router.replace("/(tabs)/booking/successful");
        router.replace({
          pathname: "/(tabs)/booking/successful",
          params: {
            message: "Modification Successful",
            closePath: "/booking",
          },
        });
        resolve();
      } catch (error) {
        reject(error);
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
          onPress={handleNewPayment}
        />
        <Divider size={16} />
        <LinkItem
          title={"Pay at venue"}
          icon={<StoreIcon />}
          onPress={handleNewPayment}
        />
      </View>

      {/* <TwinButton onPress={handleSubmit}>Confirm</TwinButton> */}
    </ActionSheet>
  );
};

export default PaymentMethod;
