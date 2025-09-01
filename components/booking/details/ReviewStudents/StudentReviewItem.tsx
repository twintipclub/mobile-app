import { useRef } from "react";
import { ImageSourcePropType, Pressable, Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  SharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import ArrowPressable from "@/components/common/ArrowPressable";
import Avatar from "@/components/common/Avatar";
import CheckBox from "@/components/common/CheckBox";
import SkillUpdateModal from "@/components/user/SkillUpdateModal/SkillUpdateModal";
import { NoAccountsWhiteIcon } from "@/constants/icons";

interface Props {
  name: string;
  image: ImageSourcePropType;
  level: string;
  isUpdated: boolean;
  isNoShow: boolean;
  onUpdate: () => void;
  onNoShow: () => void;
  studentId: number | string;
}

export default function StudentReviewItem({
  image,
  isUpdated,
  level,
  name,
  isNoShow,
  onUpdate,
  onNoShow,
  studentId
}: Props) {
  const studentSkillsRef = useRef<BottomSheetModalMethods>(null);

  const handleStudentsSkillsSheetOpen = () => {
    studentSkillsRef.current?.present();
  };

  const handleStudentsSkillsSheetClose = () => {
    onUpdate();
    studentSkillsRef.current?.dismiss();
  };

  function RightNoShowAction(
    prog: SharedValue<number>,
    drag: SharedValue<number>,
  ) {
    const styleAnimation = useAnimatedStyle(() => ({
      transform: [{ translateX: drag.value + 75 }],
    }));

    const handleNoShow = () => {
      drag.value = withSpring(0);
      onNoShow();
    };

    return (
      <Pressable onPress={handleNoShow}>
        <Animated.View
          style={styleAnimation}
          className="grow aspect-square items-center justify-center gap-1 bg-error-500"
        >
          <NoAccountsWhiteIcon />
          <Text className="text-white font-medium font-roboto-500 text-xs text-center">
            No Show
          </Text>
        </Animated.View>
      </Pressable>
    );
  }

  return (
    <>
      <View className=" px-4">
        <Swipeable
          friction={2}
          rightThreshold={20}
          renderRightActions={RightNoShowAction}
          enabled={!(isNoShow || isUpdated)}
        >
          <ArrowPressable
            Icon={<Avatar source={image} size={48} />}
            title={name}
            text={level}
            RightComponent={
              !isNoShow ? (
                <CheckBox
                  checked={isUpdated}
                  onPress={isUpdated ? () => {} : handleStudentsSkillsSheetOpen}
                  checkedText="Updated"
                />
              ) : (
                <Text className="text-xs font-medium font-roboto-500">
                  No Show
                </Text>
              )
            }
            onPress={isUpdated ? () => {} : handleStudentsSkillsSheetOpen}
            className="w-full p-0 py-3 rounded-none"
          />
        </Swipeable>
      </View>

      <SkillUpdateModal
        BottomSheetModalRef={studentSkillsRef}
        handleSheetChanges={() => {}}
        onConfirm={handleStudentsSkillsSheetClose}
        studentId={studentId}
      />
    </>
  );
}
