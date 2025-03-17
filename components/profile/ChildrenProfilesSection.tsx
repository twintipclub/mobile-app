import { router } from "expo-router";
import { Image, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import SectionContainer from "@/components/profile/SectionContainer";
import { getChildren } from "@/services/child/getChildren";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import { PlusIcon } from "@/constants/icons";

export default function ChildrenProfilesSection() {
  const { user } = useUser();
  const { data } = useApiQuery(["children"], getChildren());

  return (
    <SectionContainer title="Child Profile">
      {data?.map((child, index) => (
        <View key={`child-${child.id}`}>
          <ArrowPressable
            title={child.firstName}
            text={`Level ${child.statistics?.currentLevel}`}
            Icon={
              <Image
                source={getAvatarImage(child.avatar)}
                className="h-12 w-12 rounded-full aspect-square object-cover"
                alt="Child Profile Image"
                width={48}
                height={48}
              />
            }
            onPress={() => {
              router.push({
                pathname: "/user/[id]",
                params: { id: child.id as number },
              });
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
