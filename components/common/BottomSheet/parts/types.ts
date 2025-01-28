import React, { RefObject } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";

export interface ActionSheetProps {
  children: React.ReactNode;
  contentClassName?: string;
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  snapPoints?: any;
}
