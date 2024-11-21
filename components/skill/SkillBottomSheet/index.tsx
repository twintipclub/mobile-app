import React, { useCallback, useRef } from "react";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import SkillList, {
  Skill,
} from "@/components/skill/SkillBottomSheet/SkillList";
import SheetHeader from "@/components/skill/SkillBottomSheet/parts/SheetHeader";

const skillsData: Skill[] = [
  {
    id: 1,
    title: "Warm up alone",
    value: 100,
  },
  {
    id: 2,
    title: "identify outside ski and inside ski",
    value: 50,
  },
  {
    id: 3,
    title: "Parallel turns using flexion and extension on red sloped",
    value: 20,
  },
  {
    id: 4,
    title: "identify outside ski and inside ski",
    value: 50,
  },
  {
    id: 5,
    title: "identify outside ski and inside ski",
    value: 50,
  },
  {
    id: 6,
    title: "Parallel turns using flexion and extension on red sloped",
    value: 20,
  },
  {
    id: 7,
    title: "identify outside ski and inside ski",
    value: 50,
  },
];
const SkillBottomSheet = () => {
  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);

  // callbacks
  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);

  // renders
  return (
    <BottomSheet
      ref={bottomSheetRef}
      onChange={handleSheetChanges}
      snapPoints={["10%", "50%", "70%", "100%"]}
    >
      <BottomSheetView className={`flex-1 p-4`}>
        <SheetHeader />
        <SkillList data={skillsData} />
      </BottomSheetView>
    </BottomSheet>
  );
};

export default SkillBottomSheet;
