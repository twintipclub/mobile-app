import { useCallback, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import InstructorNoteSheet from "../checkout/Modals/InstructorNote/InstructorNote";
import { EditIcon } from "@/constants/icons";

type InstructorNoteProps = {
  note?: string;
};

function InstructorNote({ note }: InstructorNoteProps) {
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleBottomSheetModalChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);
  // Function to open the ActionSheet
  const openBottomSheetModal = () => {
    BottomSheetModalRef.current?.present();
  };
  // Function to close the ActionSheet
  const closeBottomSheetModal = () => {
    BottomSheetModalRef.current?.close();
  };

  return (
    <View>
      <View className={`flex flex-row items-start justify-between`}>
        <Text className="text-black text-xl font-roboto-700 ">
          Instructor Note
        </Text>
        <Pressable className={``} onPress={openBottomSheetModal}>
          <EditIcon />
        </Pressable>
      </View>
      <View className="bg-[#f5f5f5] p-4 rounded-2xl mt-2">
        <Text>{note}</Text>
      </View>
      <InstructorNoteSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleBottomSheetModalChanges}
        handleClose={closeBottomSheetModal}
      />
    </View>
  );
}

export default InstructorNote;
