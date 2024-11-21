import React from "react";
import { View } from "react-native";
import { PaperProvider } from "react-native-paper";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { appTheme } from "@/components/Providers/PaperThemeProvider";
import { Backdrop } from "@/components/common/BottomSheet/parts/BottomSheetBackDrop";
import { ActionSheetProps } from "@/components/common/BottomSheet/parts/types";

const ActionSheet: React.FC<ActionSheetProps> = ({
  children,
  contentClassName = "",
  BottomSheetModalRef,
  handleSheetChanges,
}) => {
  return (
    <View className={`flex-1`}>
      <BottomSheetModal
        ref={BottomSheetModalRef}
        onChange={handleSheetChanges}
        snapPoints={["50%", "70%"]}
        enablePanDownToClose={true}
        backdropComponent={Backdrop}
      >
        <BottomSheetView className={`flex-1 p-4 ${contentClassName}`}>
          <PaperProvider theme={appTheme}>{children}</PaperProvider>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};

export default ActionSheet;
