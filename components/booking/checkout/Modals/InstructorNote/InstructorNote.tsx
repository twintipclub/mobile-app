import React, { RefObject } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import * as Yup from "yup";
import SheetHeader from "@/components/booking/checkout/Modals/InstructorNote/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import TwinButton from "@/components/common/TwinButton";
import InputField from "@/components/form/InputField";
import { UpdateBookingNote } from "@/services/booking/updateBookingNote";
import { useApiMutation } from "@/hooks/useApiMutation";

interface InstructorNoteSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}
const validatationSchema = Yup.object({
  instructorNote: Yup.string()
    .min(5, "Instructor note should be at least 5 characters")
    .required("Instructor note is required"),
});
const InstructorNoteSheet: React.FC<InstructorNoteSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  const { mutate } = useApiMutation({
    mutationKey: ["update-booking-note"],
    mutationFn: UpdateBookingNote,
  });
  const handleFormSubmit = (values: { instructorNote: string }) => {
    mutate(
      {
        notes: values.instructorNote,
      },
      {
        onSuccess: () => {
          console.log(
            "Note updated successfully values",
            values.instructorNote,
          );
          Toast.show("Note added successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
        },
        onError: () => {
          console.log("Error updating note");
          Toast.show(
            "Some thing went wrong while adding note, please try again later",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
        },
      },
    );
  };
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
                instructorNote: "",
              }}
              onSubmit={handleFormSubmit}
              validationSchema={validatationSchema}
              validateOnBlur={true}
              validateOnChange={true}
            >
              {({ handleSubmit, errors, touched }) => (
                <>
                  <View className="flex flex-row justify-start items-center gap-4">
                    <InputField
                      className="flex-1"
                      label="Write a review"
                      name="instructorNote"
                    />
                  </View>
                  <Text className="text-red-700 text-sm my-2">
                    {touched.instructorNote && errors.instructorNote}
                  </Text>
                  <View className="mt-0">
                    <TwinButton
                      onPress={() => {
                        handleSubmit();
                        handleClose();
                      }}
                    >
                      Submit
                    </TwinButton>
                  </View>
                </>
              )}
            </Formik>
          </View>
        </View>
      </>
    </ActionSheet>
  );
};

export default InstructorNoteSheet;
