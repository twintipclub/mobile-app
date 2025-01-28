import { ImageSourcePropType } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import Avatar from "@/components/common/Avatar";
import CheckBox from "@/components/common/CheckBox";

export interface Student {
  image: ImageSourcePropType;
  name: string;
  level: string;
  isAdded: boolean;
}

interface StudentItemProps {
  item: Student;
  index: number;
  toggleStudentAddition: (index: number) => () => void;
}

export default function StudentItem({
  item,
  index,
  toggleStudentAddition,
}: StudentItemProps) {
  return (
    <ArrowPressable
      className="bg-transparent"
      title={item.name}
      text={`Level ${item.level}`}
      Icon={<Avatar source={item.image} size={48} />}
      RightComponent={
        <CheckBox
          checkedText="Added"
          checked={item.isAdded}
          onPress={toggleStudentAddition(index)}
        />
      }
      onPress={toggleStudentAddition(index)}
    />
  );
}
