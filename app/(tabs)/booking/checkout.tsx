import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import ClassSummary from "@/components/booking/checkout/ClassSummary";
import InstructorNote from "@/components/booking/checkout/InstructorNote";
import MightLike from "@/components/booking/checkout/MightLike";
import OurPolicy from "@/components/booking/checkout/OurPolicy";
import PromoCode from "@/components/booking/checkout/PromoCode";
import SummaryFooter from "@/components/booking/checkout/SummaryFooter";
import Divider from "@/components/common/Divider";
import ScreenHeader from "@/components/common/ScreenHeader";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import { getACtiveBooking } from "@/services/booking/getActiveBooking";
import { getActiveBookingCart } from "@/services/booking/getActiveBookingCart";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useBooking } from "@/store/booking-context";

const Checkout = () => {
  const { getTotalPrice, bookedSessions } = useBooking();
  const [instructorNote, setInstructorNote] = useState("");
  const { data, isLoading, error } = useApiQuery(
    ["active-booking"],
    getActiveBookingCart,
  );

  if (isLoading) return <Loading />;
  if (error) return <Error />;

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
          <InstructorNote
            bookingId={data?.data?.id ?? 1}
            onNoteChange={setInstructorNote}
          />
          <Divider size={32} />
          <ClassSummary />
        </View>
      </ScrollView>
      <SummaryFooter total={getTotalPrice()} bookingId={data?.data?.id} instructorNote={instructorNote} />
    </>
  );
};

export default Checkout;
