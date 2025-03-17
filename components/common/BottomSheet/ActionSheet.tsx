import React from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { PaperProvider } from "react-native-paper";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { appTheme } from "@/components/Providers/PaperThemeProvider";
import { Backdrop } from "@/components/common/BottomSheet/parts/BottomSheetBackDrop";
import { ActionSheetProps } from "@/components/common/BottomSheet/parts/types";

const ActionSheet: React.FC<
  ActionSheetProps & { handleIndicatorStyle?: StyleProp<ViewStyle> }
> = ({
  children,
  contentClassName = "",
  BottomSheetModalRef,
  handleSheetChanges,
  snapPoints = ["40", "50%", "70%"],
  handleIndicatorStyle,
}) => {
  return (
    <View className={`flex-1`}>
      <BottomSheetModal
        ref={BottomSheetModalRef}
        onChange={handleSheetChanges}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={Backdrop}
        enableContentPanningGesture={false}
        handleIndicatorStyle={handleIndicatorStyle}
      >
        <BottomSheetView className={`flex-1 p-4 ${contentClassName}`}>
          <PaperProvider theme={appTheme}>{children}</PaperProvider>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};

export default ActionSheet;
