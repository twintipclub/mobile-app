import React, { RefObject } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import SheetHeader from "@/components/booking/parent&child/StudentsSheet/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import { StudentsCheckList } from "@/components/home/sections/(teacher)/StudentsCheckList";

interface ChangeAccountSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

const ChangeAccountSheet: React.FC<ChangeAccountSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
    >
      <SheetHeader onClose={handleClose} />
      <Text className="pt-4 text-base font-roboto-400 font-normal tracking-tight text-[#979797]">
        If you aim to book for students in a group make sure they are of similar
        level, or else you won’t find availabilities.
      </Text>
      <View className={`mt-4 rounded-2xl bg-[#F5F5F5] p-4`}>
        <StudentsCheckList />
      </View>
    </ActionSheet>
  );
};

export default ChangeAccountSheet;
