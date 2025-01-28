import { useRef, useState } from "react";
import { router } from "expo-router";
import { View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import ArrowPressable from "@/components/common/ArrowPressable";
import Avatar from "@/components/common/Avatar";
import CheckBox from "@/components/common/CheckBox";
import Divider from "@/components/common/Divider";
import SectionTitle from "@/components/common/SectionTitle";
import { StudentsSheet } from "@/components/home/sections/(teacher)/StudentsSheet";
import { PlusIcon } from "@/constants/icons";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

interface Props {
  sessionId: string;
  studentNum?: number;
}

export default function StudentAttending({ sessionId, studentNum }: Props) {
  const [students, setStudents] = useState<(typeof DATA)[0][]>(DATA);
  const studentsRef = useRef<BottomSheetModalMethods>(null);

  const handleStudentsSheetOpen = () => {
    studentsRef.current?.present();
  };

  const handleStudentsSheetClose = () => {
    studentsRef.current?.dismiss();
  };

  const toggleAccountSelection = (index: number) => () => {
    setStudents((prev) =>
      prev.map((student, i) => {
        if (i === index) {
          return {
            ...student,
            isCheckedIn: !student.isCheckedIn,
          };
        }
        return student;
      }),
    );
  };

  const handleAddStudentPress = () => {
    router.push({
      pathname: "/booking/student-list",
      params: { sessionId },
    });
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="Students attending"
        description="Learn about your students and check them in"
      />

      <View className="bg-white rounded-xl">
        {DATA.slice(0, studentNum).map((item, index) => (
          <View key={`${index}-${item.name}`}>
            <ArrowPressable
              Icon={<Avatar source={item.image} size={48} />}
              title={item.name}
              text={item.level}
              RightComponent={
                <CheckBox
                  checked={students[index].isCheckedIn}
                  onPress={toggleAccountSelection(index)}
                />
              }
              onPress={toggleAccountSelection(index)}
            />
            {studentNum && studentNum > 4 && <Divider className="mx-4" />}
          </View>
        ))}
        {studentNum && studentNum > 4 && (
          <ArrowPressable
            text="View all 8 students"
            onPress={handleStudentsSheetOpen}
            className="py-6"
          />
        )}
      </View>

      <ArrowPressable
        text="Add Student"
        Icon={<PlusIcon />}
        onPress={handleAddStudentPress}
      />

      <StudentsSheet
        BottomSheetModalRef={studentsRef}
        handleSheetChanges={() => {}}
        handleClose={handleStudentsSheetClose}
      />
    </View>
  );
}

const DATA = [
  {
    image: DummyProfileImage,
    name: "John Doe",
    level: "Level 8",
    isCheckedIn: true,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "Level 8",
    isCheckedIn: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "Level 8",
    isCheckedIn: false,
  },
];
