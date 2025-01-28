import { useRef } from "react";
import { Text, View } from "react-native";
import { FormValues } from "@/app/(tabs)/profile/settings/login-and-security";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ArrowPressable from "@/components/common/ArrowPressable";
import InputField from "@/components/form/InputField";
import ChangeEmailFormSheet from "./ChangeEmailFormSheet";
import { EmailIcon } from "@/constants/icons";

interface Props {}

export default function ChangeEmail({}: Props) {
  const changeEmailRef = useRef<BottomSheetModalMethods>(null);

  const handleOpen = () => {
    changeEmailRef.current?.present();
  };

  const handleClose = () => {
    changeEmailRef.current?.dismiss();
  };

  return (
    <View>
      <View className="gap-4">
        <Text className="text-lg font-bold font-roboto-700 leading-[21px]">
          Email address
        </Text>
        <InputField<FormValues>
          name="email"
          label="Email"
          className="border-black"
          readOnly
        />
        <Text className="text-sm font-roboto-400">
          We’ll send you confirmations and receipts
        </Text>
        <ArrowPressable
          Icon={<EmailIcon />}
          text="Change email"
          onPress={handleOpen}
        />
      </View>

      <ChangeEmailFormSheet ref={changeEmailRef} handleClose={handleClose} />
    </View>
  );
}
