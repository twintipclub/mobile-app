import { ForwardedRef, forwardRef } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { ToggleButton } from "react-native-paper";
import {
  FontAwesome5,
  Fontisto,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import Form from "./Form";
import { UserRoleProp, useUser } from "@/store/user-context";

interface Props {}

export default forwardRef(function LoginSignupActionSheet(
  {}: Props,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  const { userRole, setUserRole } = useUser();

  const handleClose = () => {
    ref?.current.dismiss();
  };

  return (
    <ActionSheet BottomSheetModalRef={ref} handleSheetChanges={() => {}}>
      <ActionSheetTitle
        title="Login or Sign up"
        handleSheetClose={handleClose}
      />

      <View className="items-center pt-8 gap-2">
        <Text className="text-lg font-roboto-400">
          User Role (teacher | parent | child)
        </Text>
        <ToggleButton.Row
          onValueChange={(value) => {
            if (!value) return;

            setUserRole(value as UserRoleProp);
            if (value === "child") {
              handleClose();
              router.push("/home");
            }
          }}
          value={userRole}
        >
          <ToggleButton
            icon={() => <FontAwesome5 name="chalkboard-teacher" size={20} />}
            value="teacher"
          />
          <ToggleButton
            icon={() => <Fontisto name="person" size={20} />}
            value="parent"
          />
          <ToggleButton
            icon={() => <MaterialCommunityIcons name="baby-face" size={20} />}
            value="child"
          />
        </ToggleButton.Row>
      </View>

      <Form closeActionSheet={handleClose} />
    </ActionSheet>
  );
});
