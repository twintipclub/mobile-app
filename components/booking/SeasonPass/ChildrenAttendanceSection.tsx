import { View } from "react-native";
import { useFormikContext } from "formik";
import ArrowPressable from "@/components/common/ArrowPressable";
import Avatar from "@/components/common/Avatar";
import CheckBox from "@/components/common/CheckBox";
import Divider from "@/components/common/Divider";
import SectionTitle from "@/components/common/SectionTitle";
import { FormValues } from "./FormTypes";

export default function ChildrenAttendanceSection() {
  const { values, setFieldValue } = useFormikContext<FormValues>();

  const toggleChildAttendance = (index: number) => () => {
    setFieldValue(
      "attendedChildren",
      values.attendedChildren.map((child, i) =>
        i === index ? { ...child, isAttending: !child.isAttending } : child,
      ),
    );
  };

  return (
    <View className="gap-4">
      <SectionTitle
        title="Who will be attending"
        description="Select who will be joining the sessions"
      />

      <View className="bg-[#f5f5f5] rounded-xl">
        {values.attendedChildren.map((child, index) => (
          <View key={child.id}>
            <ArrowPressable
              Icon={<Avatar source={child.image} size={48} />}
              title={child.name}
              text={`Level ${child.level}`}
              RightComponent={
                <CheckBox
                  checked={!!child.isAttending}
                  onPress={toggleChildAttendance(index)}
                  checkedText=""
                />
              }
              onPress={toggleChildAttendance(index)}
              className="bg-transparent"
            />
            {index !== values.attendedChildren.length - 1 && (
              <Divider className="mx-4" />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
