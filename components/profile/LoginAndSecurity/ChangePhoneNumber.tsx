import { useRef } from "react";
import { Text, View } from "react-native";
import { FormValues } from "@/app/(tabs)/profile/settings/login-and-security";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ArrowPressable from "@/components/common/ArrowPressable";
import InputField from "@/components/form/InputField";
import ChangePhoneNumberFormSheet from "./ChangePhoneNumberFormSheet";
import { PhonePrimaryIcon } from "@/constants/icons";

interface Props {}

export default function ChangePhoneNumber({}: Props) {
  const changePhoneRef = useRef<BottomSheetModalMethods>(null);

  const handleOpen = () => {
    changePhoneRef.current?.present();
  };
  const handleClose = () => {
    changePhoneRef.current?.dismiss();
  };

  return (
    <View>
      <View className="gap-4">
        <Text className="text-lg font-bold font-roboto-700 leading-[21px]">
          Phone number
        </Text>
        <InputField<FormValues>
          name="phone"
          label="Phone number"
          type="phone"
          className="border-black"
          codeClassName="border-black"
          inputMode="tel"
          readOnly
        />
        <ArrowPressable
          Icon={<PhonePrimaryIcon />}
          text="Change number"
          onPress={handleOpen}
        />
      </View>
      <ChangePhoneNumberFormSheet
        ref={changePhoneRef}
        handleClose={handleClose}
      />
    </View>
  );
}
