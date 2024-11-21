import { useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { FormValues } from "@/app/child/create-account";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useFormikContext } from "formik";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";
import { ArrowDownIcon } from "@/constants/icons";

interface Props {}

export default function PersonalInfo({}: Props) {
  const ganderSheetRef = useRef<BottomSheetModalMethods>(null);
  const { values, handleChange } = useFormikContext<FormValues>();

  const handleClose = () => {
    ganderSheetRef?.current?.dismiss();
  };

  const handleOpen = () => {
    ganderSheetRef?.current?.present();
  };

  const handleGenderChange = (value: string) => () => {
    handleChange("gender")(value);
    handleClose();
  };

  return (
    <SectionContainerWithTitle title="Additional Information">
      <View>
        <InputField<FormValues>
          label="First name"
          name="firstName"
          className="rounded-b-none"
        />
        <InputField<FormValues>
          label="Last name"
          name="lastName"
          className="-my-0.5 rounded-none"
        />

        <InputField<FormValues>
          label="Gender"
          name="gender"
          className="rounded-t-none"
          readOnly
          onPress={handleOpen}
          Icon={<ArrowDownIcon />}
        />

        <ActionSheet
          BottomSheetModalRef={ganderSheetRef}
          handleSheetChanges={() => {}}
        >
          <ActionSheetTitle title="Gender" handleSheetClose={handleClose} />
          <Pressable
            className="flex-row justify-between border-b border-[##D1D1D6] py-6"
            onPress={handleGenderChange("male")}
          >
            <View className="flex-row items-center gap-2">
              <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
                male
              </Text>
            </View>
            <View
              className={`${"male" === values.gender ? "opacity-100" : "opacity-0"} transition-opacity`}
            >
              <Ionicons name="checkmark" size={24} />
            </View>
          </Pressable>
          <Pressable
            className="flex-row justify-between border-b border-[##D1D1D6] py-6"
            onPress={handleGenderChange("female")}
          >
            <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
              female
            </Text>
            <View
              className={`${"female" === values.gender ? "opacity-100" : "opacity-0"} transition-opacity`}
            >
              <Ionicons name="checkmark" size={24} />
            </View>
          </Pressable>
        </ActionSheet>
      </View>
    </SectionContainerWithTitle>
  );
}
