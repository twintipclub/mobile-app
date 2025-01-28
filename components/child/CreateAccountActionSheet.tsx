import { ForwardedRef, forwardRef } from "react";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Button from "@/components/ui/Button";
import {
  CalendarIcon,
  ChildAccountIcon,
  PhonePrimaryIcon,
  ShareAccountIcon,
} from "@/constants/icons";

interface Props {}

export default forwardRef(function CreateAccountActionSheet(
  {}: Props,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  const handleClose = () => {
    ref?.current.dismiss();
  };

  const handleGetStarted = () => {
    handleClose();
    router.push({ pathname: "/child/create-account" });
  };

  return (
    <ActionSheet
      BottomSheetModalRef={ref}
      handleSheetChanges={() => {}}
      snapPoints={["70%"]}
    >
      <View className="gap-8">
        <View className="items-center gap-6">
          <ChildAccountIcon width={54} height={54} />
          <Text className="text-center text-[32px] font-roboto-700 font-bold leading-[37.5px]">
            Create a Child Account
          </Text>
        </View>

        <View className="gap-4">
          <View className="flex-row gap-2">
            <ShareAccountIcon width={20} height={20} />

            <View className="w-11/12 gap-1">
              <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
                Share the account
              </Text>
              <Text className="text-base font-roboto-400 leading-[18.75px]">
                Generate a supervised account for your kids so they can keep
                track of their sessions and progress
              </Text>
            </View>
          </View>

          <View className="flex-row gap-2">
            <CalendarIcon width={20} height={20} />

            <View className="w-11/12 gap-1">
              <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
                Book and plan their ski session
              </Text>
              <Text className="text-base font-roboto-400 leading-[18.75px]">
                Plan and book your child’s ski sessions thought the season
              </Text>
            </View>
          </View>

          <View className="flex-row gap-2">
            <PhonePrimaryIcon width={20} height={20} />

            <View className="w-11/12 gap-1">
              <Text className="text-base font-roboto-700 font-bold leading-[18.75px]">
                Share the account
              </Text>
              <Text className="text-base font-roboto-400 leading-[18.75px]">
                Generate a supervised account for your kids so they can keep
                track of their sessions and progress
              </Text>
            </View>
          </View>
        </View>

        <View className="gap-2">
          <Button
            mode="contained"
            containerClassName="bg-primary-500"
            onPress={handleGetStarted}
          >
            Get Started
          </Button>
          <Button
            mode="text"
            containerClassName="bg-transparent"
            onPress={handleClose}
          >
            Not now
          </Button>
        </View>
      </View>
    </ActionSheet>
  );
});
