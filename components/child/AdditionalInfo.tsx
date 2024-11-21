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

export default function AdditionalInfo({}: Props) {
  const schoolSheetRef = useRef<BottomSheetModalMethods>(null);
  const { values, handleChange } = useFormikContext<FormValues>();

  const handleClose = () => {
    schoolSheetRef?.current?.dismiss();
  };

  const handleOpen = () => {
    schoolSheetRef?.current?.present();
  };

  const handleSchoolChange = (value: string) => () => {
    handleChange("school")(value);
    handleClose();
  };

  return (
    <SectionContainerWithTitle title="Personal Information">
      <View>
        <InputField<FormValues>
          label="Spoken Languages"
          name="spokenLanguages"
          className="-mb-0.5 rounded-b-none"
          labelClassName="w-80"
        />

        <InputField<FormValues>
          label="School"
          name="school"
          className="rounded-t-none"
          readOnly
          onPress={handleOpen}
          Icon={<ArrowDownIcon />}
        />

        <ActionSheet
          BottomSheetModalRef={schoolSheetRef}
          handleSheetChanges={() => {}}
        >
          <ActionSheetTitle title="School" handleSheetClose={handleClose} />
          <Pressable
            className="flex-row justify-between border-b border-[##D1D1D6] py-6"
            onPress={handleSchoolChange("international-college")}
          >
            <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
              International College
            </Text>
            <View
              className={`${"international-college" === values.gender ? "opacity-100" : "opacity-0"} transition-opacity`}
            >
              <Ionicons name="checkmark" size={24} />
            </View>
          </Pressable>
          <Pressable
            className="flex-row justify-between border-b border-[##D1D1D6] py-6"
            onPress={handleSchoolChange("national-college")}
          >
            <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
              National College
            </Text>
            <View
              className={`${"national-college" === values.gender ? "opacity-100" : "opacity-0"} transition-opacity`}
            >
              <Ionicons name="checkmark" size={24} />
            </View>
          </Pressable>
        </ActionSheet>
      </View>
    </SectionContainerWithTitle>
  );
}
