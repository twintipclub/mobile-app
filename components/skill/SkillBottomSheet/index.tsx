import { useRef } from "react";
import { Skill } from "@/lib/mappers/user/mapLevelsSkillsResponseToLevelsSkills";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import SkillList from "@/components/skill/SkillBottomSheet/SkillList";
import SheetHeader from "@/components/skill/SkillBottomSheet/parts/SheetHeader";

interface SkillBottomSheetProps {
  skills: Skill[];
  completedSkillsCount: number;
}

const SkillBottomSheet = ({
  skills,
  completedSkillsCount,
}: SkillBottomSheetProps) => {
  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);

  // renders
  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={["10%", "50%", "70%", "100%"]}
    >
      <BottomSheetView className="flex-1 p-4">
        <SheetHeader
          completedSkillsCount={completedSkillsCount}
          skillsCount={skills.length}
        />
        <SkillList data={skills} />
      </BottomSheetView>
    </BottomSheet>
  );
};

export default SkillBottomSheet;
