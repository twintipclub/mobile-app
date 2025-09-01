import { useCallback, useRef } from "react";
import { ImageSourcePropType, Pressable, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Avatar from "@/components/common/Avatar";
import ChangeAccountSheet from "../../HomeHeader/(parent)/ChangeAccountSheet";
import { useUser } from "@/store/user-context";

const HeaderSection: React.FC<{
  name: string;
  profileImage: ImageSourcePropType;
  color?: string;
}> = ({ name, profileImage, color = "#fff" }) => {
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);
  const { user } = useUser();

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
      {user?.avatar ? (
        user?.avatar.attributes.avatar &&
        user?.avatar.attributes.avatar !== "" ? (
          <Avatar uri={user?.avatar.attributes.avatar} size={50} />
        ) : (
          <Avatar source={profileImage} size={50} />
        )
      ) : (
        <Avatar source={profileImage} size={50} />
      )}
      <View className="flex-row items-center gap-4">
        <Text
          className="mr-1 text-3xl font-roboto-700 font-bold"
          style={{ color }}
        >
          {name}
        </Text>
        {user?.role !== "athlete" && (
          <Pressable onPress={openActionSheet}>
            <FontAwesome name={"chevron-down"} color={color} />
          </Pressable>
        )}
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
