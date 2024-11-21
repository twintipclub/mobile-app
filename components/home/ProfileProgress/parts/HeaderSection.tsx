import React, { useCallback, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Avatar from "@/components/common/Avatar";
import ChangeAccountSheet from "../../HomeHeader/(parent)/ChangeAccountSheet";

const HeaderSection: React.FC<{
  name: string;
  profileImage: string;
  color?: string;
}> = ({ name, profileImage, color = "#fff" }) => {
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const openActionSheet = () => {
    BottomSheetModalRef.current?.present();
  };

  // Function to close the ActionSheet
  const closeActionSheet = () => {
    BottomSheetModalRef.current?.close();
  };
  return (
    <View className="mb-2 flex flex-row items-center justify-start gap-2">
      <Avatar uri={profileImage} size={50} />
      <View className="flex-row items-center gap-4">
        <Text
          className="mr-1 text-3xl font-roboto-700 font-bold"
          style={{ color }}
        >
          {name}
        </Text>
        <Pressable onPress={openActionSheet}>
          <FontAwesome name={"chevron-down"} color={color} />
        </Pressable>
      </View>
      <ChangeAccountSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
        handleClose={closeActionSheet}
      />
    </View>
  );
};

export default HeaderSection;
