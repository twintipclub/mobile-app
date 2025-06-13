import React from "react";
import { ScrollView, View } from "react-native";
import ClassSummary from "@/components/booking/checkout/ClassSummary";
import InstructorNote from "@/components/booking/checkout/InstructorNote";
import MightLike from "@/components/booking/checkout/MightLike";
import OurPolicy from "@/components/booking/checkout/OurPolicy";
import PromoCode from "@/components/booking/checkout/PromoCode";
import SummaryFooter from "@/components/booking/checkout/SummaryFooter";
import Divider from "@/components/common/Divider";
import ScreenHeader from "@/components/common/ScreenHeader";
import { useBooking } from "@/store/booking-context";

const Checkout = () => {
  const { getTotalPrice, bookedSessions } = useBooking();
  return (
    <>
      <ScreenHeader
        href="/booking"
        title={"Summary"}
        className="bg-white py-3 gap-2"
        titleClassName="text-3xl"
      />
      <ScrollView>
        <View className={`p-4 bg-white`}>
          <OurPolicy />
          <Divider size={32} />
          <MightLike />
          <Divider size={32} />
          <PromoCode />
          <Divider size={32} />
          <InstructorNote />
          <Divider size={32} />
          <ClassSummary />
        </View>
      </ScrollView>
      <SummaryFooter total={getTotalPrice()}/>
    </>
  );
};

export default Checkout;
