import React, { RefObject } from "react";
import { Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import SheetHeader from "@/components/booking/parent&child/AddStudents/SheetHeader";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import { StudentsCheckList } from "@/components/home/sections/(teacher)/StudentsCheckList";
import Error from "@/components/ui/Error";
import NoData from "@/components/ui/NoData";

interface AddStudentsSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  childrenData?: Partial<ChildUser>[];
  isError?: boolean;
}

const AddStudentsSheet: React.FC<AddStudentsSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
  childrenData,
  isError,
}) => {
  const component = () => {
    if (isError) return <Error goBackText="" />;
    else if (!childrenData || childrenData?.length === 0)
      return <NoData goBackText="" />;
    else if (childrenData)
      return <StudentsCheckList childrenData={childrenData} />;
  };

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["48%"]}
    >
      <SheetHeader onClose={handleClose} />
      <Text className="pt-4 text-base font-roboto-400 font-normal tracking-tight text-[#979797]">
        If you aim to book for students in a group make sure they are of similar
        level, or else you won’t find availabilities.
      </Text>
      <View className={`mt-4 rounded-2xl bg-[#F5F5F5] p-4`}>{component()}</View>
    </ActionSheet>
  );
};

export default AddStudentsSheet;
