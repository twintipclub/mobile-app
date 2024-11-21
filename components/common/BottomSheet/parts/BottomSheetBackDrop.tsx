import { BottomSheetBackdrop } from "@gorhom/bottom-sheet";

export const Backdrop = (props: any) => (
  <BottomSheetBackdrop
    {...props}
    opacity={0.7}
    appearsOnIndex={0}
    disappearsOnIndex={-1}
  />
);
