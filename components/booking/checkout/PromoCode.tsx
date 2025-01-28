import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Formik } from "formik";
import InputField from "@/components/form/InputField";

// For the delete icon

const PromoCode = () => {
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleDelete = () => {
    setSubmittedCode(null); // Clear the submitted promo code
  };

  return (
    <View>
      <Text className="text-black text-xl font-roboto-700 tracking-tight mb-4">
        Promo code
      </Text>
      <View>
        {submittedCode ? (
          <View className="flex flex-row justify-between items-center">
            <View>
              <Text className="text-black text-lg font-roboto-700">
                {submittedCode}
              </Text>
              <Text className="text-black text-sm font-roboto-400">
                Added Successfully
              </Text>
            </View>
            <Pressable onPress={handleDelete}>
              <MaterialIcons name="delete" size={24} color="red" />
            </Pressable>
          </View>
        ) : (
          <Formik
            initialValues={{
              promoCode: "",
            }}
            onSubmit={(values, { resetForm }) => {
              setSubmittedCode(values.promoCode); // Save the promo code
              resetForm(); // Reset the form
            }}
          >
            {({ handleSubmit, setFieldValue, values }) => (
              <View className="flex flex-row justify-start items-center gap-4">
                <InputField
                  className="flex-1"
                  label="Promo code"
                  name="promoCode"
                />
                <Pressable
                  onPress={handleSubmit}
                  className={`py-4 rounded-3xl flex justify-center items-center`}
                  style={{
                    width: 88,
                    backgroundColor: values.promoCode ? "#0471af" : "#c4c4c4",
                  }}
                >
                  <Text className="text-white font-roboto-500">Add</Text>
                </Pressable>
              </View>
            )}
          </Formik>
        )}
      </View>
    </View>
  );
};

export default PromoCode;
