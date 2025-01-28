import { useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { FormValues } from "@/app/fill-user-info";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useFormikContext } from "formik";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import SectionContainerWithTitle from "@/components/common/SectionContainerWithTitle";
import InputField from "@/components/form/InputField";
import { useUser } from "@/store/user-context";
import {
  ArrowDownIcon,
  LebanonIcon,
  SwitzerlandIcon,
  UAEIcon,
  UKIcon,
} from "@/constants/icons";

export default function PersonalInfo() {
  const { user } = useUser();
  const { handleChange, values } = useFormikContext<FormValues>();
  const nationalityRef = useRef<BottomSheetModalMethods>(null);
  const genderRef = useRef<BottomSheetModalMethods>(null);

  const handleCloseNationality = () => {
    nationalityRef?.current?.dismiss();
  };

  const handleCloseGender = () => {
    genderRef?.current?.dismiss();
  };

  const handleOpenNationality = () => {
    nationalityRef?.current?.present();
  };

  const handleOpenGender = () => {
    genderRef?.current?.present();
  };

  const handleNationalityChange = (value: string) => () => {
    handleChange("nationality")(value);
    handleCloseNationality();
  };

  const handleGenderChange = (value: string) => () => {
    handleChange("gender")(value);
    handleCloseGender();
  };

  return (
    <SectionContainerWithTitle title="Personal Information">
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

        {user?.role === "user" && (
          <>
            <InputField<FormValues>
              label="Nationality"
              name="nationality"
              className="rounded-t-none"
              readOnly
              onPress={handleOpenNationality}
              Icon={<ArrowDownIcon />}
            />

            <ActionSheet
              BottomSheetModalRef={nationalityRef}
              handleSheetChanges={() => {}}
              snapPoints={["90%"]}
            >
              <ActionSheetTitle
                title="Nationality"
                handleSheetClose={handleCloseNationality}
              />
              {NATIONALITIES.map((nationality, index) => (
                <Pressable
                  key={`${nationality}-${index}`}
                  className="flex-row justify-between border-b border-[##D1D1D6] py-6"
                  onPress={handleNationalityChange(nationality.name)}
                >
                  <View className="flex-row items-center gap-2">
                    <nationality.Icon />
                    <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
                      {nationality.name}
                    </Text>
                  </View>
                  <View
                    className={`${nationality.name === values.nationality ? "opacity-100" : "opacity-0"} transition-opacity`}
                  >
                    <Ionicons name="checkmark" size={24} />
                  </View>
                </Pressable>
              ))}
            </ActionSheet>
          </>
        )}

        {user?.role === "coach" && (
          <>
            <InputField<FormValues>
              label="Gender"
              name="gender"
              className="rounded-none -mb-0.5"
              readOnly
              onPress={handleOpenGender}
              Icon={<ArrowDownIcon />}
            />

            <ActionSheet
              BottomSheetModalRef={genderRef}
              handleSheetChanges={() => {}}
            >
              <ActionSheetTitle
                title="Nationality"
                handleSheetClose={handleCloseGender}
              />
              <Pressable
                className="flex-row justify-between border-b border-[##D1D1D6] py-6"
                onPress={handleGenderChange("male")}
              >
                <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
                  Male
                </Text>
                <View
                  className={`${"male" === values.nationality ? "opacity-100" : "opacity-0"} transition-opacity`}
                >
                  <Ionicons name="checkmark" size={24} />
                </View>
              </Pressable>
              <Pressable
                className="flex-row justify-between border-b border-[##D1D1D6] py-6"
                onPress={handleGenderChange("female")}
              >
                <Text className="text-base font-roboto-400 capitalize leading-[18.75px]">
                  Female
                </Text>
                <View
                  className={`${"female" === values.nationality ? "opacity-100" : "opacity-0"} transition-opacity`}
                >
                  <Ionicons name="checkmark" size={24} />
                </View>
              </Pressable>
            </ActionSheet>

            <InputField<FormValues>
              label="Spoken Languages"
              name="spokenLangs"
              className="rounded-t-none"
              labelClassName="w-80"
            />
          </>
        )}
      </View>
    </SectionContainerWithTitle>
  );
}

const NATIONALITIES = [
  {
    name: "Lebanon",
    Icon: LebanonIcon,
  },
  {
    name: "Switzerland",
    Icon: SwitzerlandIcon,
  },
  {
    name: "United Kingdom",
    Icon: UKIcon,
  },
  {
    name: "UAE",
    Icon: UAEIcon,
  },
];
