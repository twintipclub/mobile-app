import React, { RefObject, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import SheetHeader from "@/components/booking/checkout/Modals/ReviewInstructor/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import TwinButton from "@/components/common/TwinButton";
import InputField from "@/components/form/InputField";
import {
  Review,
  addReviewToSchedule,
} from "@/services/reviews/addReviewToSchedule";
import { useApiMutation } from "@/hooks/useApiMutation";
import { ConfirmIcon, EmptyStarIcon, FillStarIcon } from "@/constants/icons";

interface ReviewInstructorSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  scheduleId: string;
}

const ReviewInstructor: React.FC<ReviewInstructorSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  scheduleId,
}) => {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  console.log("ReviewInstructor rendered with scheduleId:", scheduleId);
  
  const instructor = {
    name: "Charbel Doe",
    specialty: "Alpine Ski",
    avatarUrl: "https://avatarfiles.alphacoders.com/364/364538.png",
  };

  const { mutate } = useApiMutation({
    mutationKey: ["review-instructor"],
    mutationFn: addReviewToSchedule,
  });

  const handleReviewSubmit = (values: Review) => {
    mutate(
      {
        comment: values.comment,
        rating: values.rating,
        scheduleId: values.scheduleId,
      },
      {
        onError: (error) => {
          console.log("Something went wrong:", error.message);
          Toast.show("Something went wrong, please try again later", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "red",
            textColor: "white",
          });
          handleClose();
        },
        onSuccess: (data) => {
          console.log("Review submitted successfully:", data);
          setIsSubmitted(true);
          Toast.show("Review submitted successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
          handleClose();
        },
      },
    );
  };

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["50%"]}
    >
      <SheetHeader onClose={handleClose} />

      {isSubmitted ? (
        <View className="items-center justify-center flex-1 gap-8">
          <ConfirmIcon />
          <Text className="text-[32px] font-bold font-['Roboto']">
            Review Submitted
          </Text>
        </View>
      ) : (
        <View className="items-start justify-center">
          <View className="w-full px-4">
            <Formik
              initialValues={{
                rating: 0,
                comment: "",
                isSubmitted: false,
                scheduleId: scheduleId,
              }}
              validate={(values) => {
                const errors: Partial<Record<keyof Review, string>> = {};
                if (!values.rating || values.rating === 0) {
                  errors.rating = "* Rating is required.";
                }
                if (!values.comment || values.comment === "") {
                  errors.rating = "* Comment is required.";
                }
                return errors;
              }}
              onSubmit={(values) => handleReviewSubmit(values)}
            >
              {({
                handleSubmit,
                setFieldValue,
                setFieldTouched,
                errors,
                touched,
                values,
              }) => (
                <>
                  {values.isSubmitted ? (
                    <View className="items-center justify-center flex-1 gap-8">
                      <ConfirmIcon />
                      <Text className="text-[32px] font-bold font-['Roboto']">
                        Review Submitted
                      </Text>
                    </View>
                  ) : (
                    <>
                      <View className="items-start justify-center mt-4">
                        <Text className="text-xl font-bold tracking-tight mb-4">
                          How was your instructor?
                        </Text>

                        <View className="flex-row mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <TouchableOpacity
                              key={star}
                              onPress={() => {
                                setFieldValue("rating", star);
                                setFieldTouched("rating", true);
                              }}
                              style={{ marginRight: 4 }}
                            >
                              {star <= values.rating ? (
                                <FillStarIcon />
                              ) : (
                                <EmptyStarIcon />
                              )}
                            </TouchableOpacity>
                          ))}
                        </View>

                        {errors.rating && touched.rating && (
                          <Text className="text-red-500 text-sm mb-4">
                            {errors.rating}
                          </Text>
                        )}

                        <View className="w-full px-4">
                          <View className="flex flex-row justify-start items-center gap-4 mb-4">
                            <InputField
                              className="flex-1"
                              label="Write a review"
                              name="comment"
                            />
                          </View>
                        </View>
                      </View>

                      {errors.comment && touched.comment && (
                        <Text className="text-red-500 text-sm mb-4">
                          {errors.comment}
                        </Text>
                      )}
                      <View className="mt-auto">
                        <TwinButton onPress={handleSubmit}>Submit</TwinButton>
                      </View>
                    </>
                  )}
                </>
              )}
            </Formik>
          </View>
        </View>
      )}
    </ActionSheet>
  );
};

export default ReviewInstructor;
