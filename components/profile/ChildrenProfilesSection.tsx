import { router } from "expo-router";
import { Image, ImageSourcePropType, Text, View } from "react-native";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import SectionContainer from "@/components/profile/SectionContainer";
import { PlusIcon } from "@/constants/icons";

interface Props {
  children: {
    name: string;
    level: number;
    image: ImageSourcePropType;
  }[];
}

export default function ChildrenProfilesSection({ children }: Props) {
  return (
    <SectionContainer title="Child Profile">
      {children.map((child, index) => (
        <View key={`child-${child.name}-${index}`}>
          <ArrowPressable
            title={child.name}
            text={`Level ${child.level}`}
            Icon={
              <Image
                source={child.image}
                className="h-12 w-12 rounded-full aspect-square object-cover"
                alt="Child Profile Image"
                width={48}
                height={48}
              />
            }
            onPress={() => {
              router.push("/user");
            }}
          />
          <Divider className="mx-4" />
        </View>
      ))}

      <ArrowPressable
        text="Add Child Account"
        Icon={<PlusIcon />}
        onPress={() => {
          router.push("/child/create-account");
        }}
      />
    </SectionContainer>
  );
}
