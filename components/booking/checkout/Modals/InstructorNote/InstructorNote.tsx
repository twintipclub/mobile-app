import React, { RefObject } from "react";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import SheetHeader from "@/components/booking/checkout/Modals/InstructorNote/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import TwinButton from "@/components/common/TwinButton";
import InputField from "@/components/form/InputField";

interface InstructorNoteSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

const InstructorNoteSheet: React.FC<InstructorNoteSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["35%"]}
    >
      <SheetHeader onClose={handleClose} />
      <>
        <View className="items-start justify-center mt-8">
          <View className="w-full ">
            <Formik
              initialValues={{
                review: "",
              }}
              onSubmit={() => {}}
            >
              {({}) => (
                <View className="flex flex-row justify-start items-center gap-4">
                  <InputField
                    className="flex-1"
                    label="Write a review"
                    name="review"
                  />
                </View>
              )}
            </Formik>
          </View>
        </View>
        <View className="mt-auto">
          <TwinButton onPress={handleClose}>Submit</TwinButton>
        </View>
      </>
    </ActionSheet>
  );
};

export default InstructorNoteSheet;
