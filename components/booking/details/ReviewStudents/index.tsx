import { useState } from "react";
import { View } from "react-native";
import Divider from "@/components/common/Divider";
import SectionTitle from "@/components/common/SectionTitle";
import StudentReviewItem from "./StudentReviewItem";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

interface Props {
  studentNum?: number;
}

export default function ReviewStudents({ studentNum }: Props) {
  const [students, setStudents] = useState<(typeof DATA)[0][]>(DATA);

  const markStudentAsNoShow = (index: number) => () => {
    setStudents((prev) =>
      prev.map((student, i) => {
        if (i === index) {
          return {
            ...student,
            isNoShow: true,
          };
        }
        return student;
      }),
    );
  };

  const markStudentAsUpdated = (index: number) => () => {
    setStudents((prev) =>
      prev.map((student, i) => {
        if (i === index) {
          return {
            ...student,
            isUpdated: true,
          };
        }
        return student;
      }),
    );
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="Review Students"
        description="Review all your students performance"
      />

      <View className="bg-white rounded-xl">
        {students.slice(0, studentNum).map((item, index) => (
          <View key={index}>
            <StudentReviewItem
              image={item.image}
              isNoShow={item.isNoShow}
              isUpdated={item.isUpdated}
              level={item.level}
              name={item.name}
              onNoShow={markStudentAsNoShow(index)}
              onUpdate={markStudentAsUpdated(index)}
            />
            {index !== students.length - 1 && <Divider className="mx-4" />}
          </View>
        ))}
      </View>
    </View>
  );
}

const DATA = [
  {
    image: DummyProfileImage,
    name: "John Doe",
    level: "Level 8",
    isUpdated: true,
    isNoShow: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "Level 8",
    isUpdated: false,
    isNoShow: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "Level 8",
    isUpdated: false,
    isNoShow: false,
  },
  {
    image: DummyProfileImage,
    name: "John Doe",
    level: "Level 8",
    isUpdated: true,
    isNoShow: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "Level 8",
    isUpdated: false,
    isNoShow: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "Level 8",
    isUpdated: false,
    isNoShow: false,
  },
];
