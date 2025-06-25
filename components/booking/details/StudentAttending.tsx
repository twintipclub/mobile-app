import { useRef } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-root-toast";
import ArrowPressable from "@/components/common/ArrowPressable";
import Avatar from "@/components/common/Avatar";
import CheckBox from "@/components/common/CheckBox";
import Divider from "@/components/common/Divider";
import SectionTitle from "@/components/common/SectionTitle";
import { StudentsSheet } from "@/components/home/sections/(teacher)/StudentsSheet";
import { checkInAthlete } from "@/services/teacher/checkInAthlete";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";
import { PlusIcon } from "@/constants/icons";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

interface Props {
  sessionId: string;
  studentNum?: number;
  scheduleStudents: {
    firstName: string;
    lastName: string;
    currentLevel: string;
    avatar: string | Avatar | any;
    isAttended: boolean;
    id: number;
    pivotId: number;
  }[];
}

export default function StudentAttending({
  sessionId,
  studentNum,
  scheduleStudents,
}: Props) {
  const queryClient = useQueryClient();
  const studentsRef = useRef<BottomSheetModalMethods>(null);

  const { id } = useLocalSearchParams<{ id: string }>();
  console.log("Schedule ID:", id);

  const handleStudentsSheetOpen = () => {
    studentsRef.current?.present();
  };

  const handleStudentsSheetClose = () => {
    studentsRef.current?.dismiss();
  };

  const handleAddStudentPress = () => {
    router.push({
      pathname: "/booking/student-list",
      params: { sessionId },
    });
  };

  const { mutate } = useApiMutation({
    mutationKey: ["athlete-attend"],
    mutationFn: checkInAthlete,
  });
  const handleAthleteAttend = async (scheduleId: number, athleteId: number) => {
    mutate(
      { scheduleId: Number(id), athleteId: athleteId },
      {
        onSuccess: (data) => {
          Toast.show("Student Checked in Successfully", {
            duration: Toast.durations.LONG,
            position: Toast.positions.BOTTOM,
            backgroundColor: "green",
            textColor: "white",
          });
          queryClient.invalidateQueries({
            queryKey: ["session", sessionId],
          });
        },
        onError: (error) => {
          console.log(
            "some thing went wrong when trying to Check in athlete",
            error,
          );
          Toast.show(
            "Some thing went wrong while trying to Check in athlete, please try again later",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
        },
      },
    );
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="Students attending"
        description="Learn about your students and check them in"
      />

      <View className="bg-white rounded-xl">
        {scheduleStudents.map((student, index) => (
          <View key={`${index}-${student.firstName}`}>
            <ArrowPressable
              Icon={
                <Avatar source={getAvatarImage(student.avatar)} size={48} />
              }
              title={student.firstName}
              text={student.currentLevel}
              RightComponent={
                <CheckBox
                  checked={student.isAttended}
                  onPress={() => {
                    handleAthleteAttend(Number(id), student.id);
                  }}
                />
              }
              onPress={() => {}}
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

      {/* <ArrowPressable
        text="Add Student"
        Icon={<PlusIcon />}
        onPress={handleAddStudentPress}
      /> */}

      <StudentsSheet
        BottomSheetModalRef={studentsRef}
        handleSheetChanges={() => {}}
        handleClose={handleStudentsSheetClose}
      />
    </View>
  );
}

// const DATA = [
//   {
//     image: DummyProfileImage,
//     name: "John Doe",
//     level: "Level 8",
//     isCheckedIn: true,
//   },
//   {
//     image: AvatarPlaceholder,
//     name: "Sarah",
//     level: "Level 8",
//     isCheckedIn: false,
//   },
//   {
//     image: AvatarPlaceholder,
//     name: "Sarah",
//     level: "Level 8",
//     isCheckedIn: false,
//   },
// ];
