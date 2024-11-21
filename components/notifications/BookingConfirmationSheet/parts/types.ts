import { RefObject } from "react";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";

export interface BookingConfirmationSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
  classData?: {
    type: string;
    date: string;
    time: {
      label: string;
      duration: string;
    };
    location: string;
  };
  instructor?: {
    name: string;
    specialty: string;
    avatarUrl: string;
    languages: string[];
    certifications: string[];
  };
}
