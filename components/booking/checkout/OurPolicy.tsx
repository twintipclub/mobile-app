import React from "react";
import { Text, View } from "react-native";

const OurPolicy = () => {
  return (
    <View className={`flex gap-4`}>
      <Text className=" text-black text-xl font-roboto-700 tracking-tight">
        Our Policy
      </Text>
      <Text className="text-black font-normal font-roboto-400">
        You can modify and cancel your booking up to 48h before the session.
        Failure to show up without cancellation will lead you to lose
        reservation access on the app.{"\n"} We retain the right to change the
        instructor for any reason, in case of the unlikely happens you will have
        the option to cancel the booking even past the 48h.
      </Text>
    </View>
  );
};

export default OurPolicy;
