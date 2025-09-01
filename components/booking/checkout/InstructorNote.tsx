import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Formik } from "formik";
import InputField from "@/components/form/InputField";

interface Props {
  bookingId?: number;
  onNoteChange?: (note: string) => void;
}

const InstructorNote = ({ bookingId, onNoteChange }: Props) => {
  const [note, setNote] = useState("");

  useEffect(() => {
    onNoteChange?.(note);
  }, [note]);

  return (
    <View>
      <Text className="text-black text-xl font-roboto-700 tracking-tight mb-4">
        Instructor Note
      </Text>
      <Text className="text-[#979797] text-base tracking-tight mb-4">
        Leave a note to your instructor. The note will be applied to all your
        sessions
      </Text>
      <Formik initialValues={{ instructorNote: "" }} onSubmit={() => {}}>
        {({ setFieldValue }) => (
          <View className="flex flex-row justify-start items-center gap-4">
            <InputField
              className="flex-1"
              label="Instructor note"
              name="instructorNote"
              onChangeText={(text: string) => {
                setFieldValue("instructorNote", text);
                setNote(text);
              }}
            />
          </View>
        )}
      </Formik>
    </View>
  );
};

export default InstructorNote;
