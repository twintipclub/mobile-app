import { ForwardedRef, forwardRef } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import ActionSheetTitle from "@/components/common/BottomSheet/parts/ActionSheetTitle";
import Form from "./Form";

export default forwardRef(function LoginSignupActionSheet(
  _,
  ref: ForwardedRef<BottomSheetModalMethods>,
) {
  const handleClose = () => {
    ref?.current.dismiss();
  };

  return (
    <ActionSheet
      BottomSheetModalRef={ref}
      handleSheetChanges={() => {}}
      snapPoints={["70%", "100%"]}
    >
      <ActionSheetTitle
        title="Login or Sign up"
        handleSheetClose={handleClose}
      />

      <Form closeActionSheet={handleClose} />
    </ActionSheet>
  );
});
