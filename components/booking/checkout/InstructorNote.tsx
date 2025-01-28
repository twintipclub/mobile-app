import React from "react";
import { Text, View } from "react-native";
import { Formik } from "formik";
import InputField from "@/components/form/InputField";

const InstructorNote = () => {
  return (
    <View>
      <Text className="text-black text-xl font-roboto-700 tracking-tight mb-4">
        Instructor Note
      </Text>
      <Text className=" text-[#979797] text-base tracking-tight mb-4">
        Leave a note to your instructor. The note will be applied to all your
        sessions
      </Text>
      <View>
        <Formik
          initialValues={{
            instructorNote: "",
          }}
          onSubmit={() => {}}
        >
          {({ handleSubmit, setFieldValue, values }) => (
            <View className="flex flex-row justify-start items-center gap-4">
              <InputField
                className="flex-1"
                label="Instructor note"
                name="instructorNote"
              />
            </View>
          )}
        </Formik>
      </View>
    </View>
  );
};

export default InstructorNote;
