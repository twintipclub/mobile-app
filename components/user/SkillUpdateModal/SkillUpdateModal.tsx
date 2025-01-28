import React, { RefObject } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import Button from "@/components/ui/Button";
import MediaUpload from "@/components/user/SkillUpdateModal/MediaUpload";
import SheetHeader from "@/components/user/SkillUpdateModal/SheetHeader";
import SkillUpdate from "@/components/user/SkillUpdateModal/SkillUpdate";

interface SkillUpdateModalProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  onConfirm: () => void;
}

const SkillUpdateModal: React.FC<SkillUpdateModalProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  onConfirm,
}) => {
  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["95%"]}
    >
      <SheetHeader />
      <SkillUpdate title={"Warm up alone"} initialValue={100} />
      <SkillUpdate
        title={"identify outside ski and inside ski"}
        initialValue={50}
      />
      <SkillUpdate
        title={"Parallel turns using flexion and extension on red sloped"}
        initialValue={20}
      />
      <Divider size={32} />
      <MediaUpload />
      <Button
        containerClassName="bg-primary-500 mt-auto"
        textColor="#fff"
        onPress={onConfirm}
      >
        Confirm
      </Button>
    </ActionSheet>
  );
};

export default SkillUpdateModal;
