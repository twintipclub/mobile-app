import { router } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";
import { Button, ToggleButton } from "react-native-paper";
import {
  FontAwesome5,
  Fontisto,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import ArrowPressable from "@/components/common/ArrowPressable";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import ChildrenProfilesSection from "@/components/profile/ChildrenProfilesSection";
import LegalSection from "@/components/profile/LegalSection";
import PayoutSection from "@/components/profile/PayoutSection";
import SettingsSection from "@/components/profile/SettingsSection";
import SupportSection from "@/components/profile/SupportSection";
import { UserRoleProp, UserStatusProp, useUser } from "@/store/user-context";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

const Profile = () => {
  const { userRole, userStatus, setUserRole, setUserStatus } = useUser();

  const handleShowProfile = () => {
    router.push({
      pathname: "/user",
      params: { isMe: "true" },
    });
  };

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <Text className="text-[32px] font-roboto-700 font-bold leading-[37.5px]">
          Profile
        </Text>
        // FIXME: Temp Radio Buttons For Managing Index Roles
        <View className="items-center justify-center gap-2">
          <Text className="text-lg font-roboto-400">
            User Role (teacher | parent | child)
          </Text>
          <ToggleButton.Row
            onValueChange={(value) => setUserRole(value as UserRoleProp)}
            value={userRole}
          >
            <ToggleButton
              icon={() => <FontAwesome5 name="chalkboard-teacher" size={20} />}
              value="teacher"
            />
            <ToggleButton
              icon={() => <Fontisto name="person" size={20} />}
              value="parent"
            />
            <ToggleButton
              icon={() => <MaterialCommunityIcons name="baby-face" size={20} />}
              value="child"
            />
          </ToggleButton.Row>
          <Divider size={10} />
          <Text className="text-lg font-roboto-400">
            book status (booked | unbooked)
          </Text>
          <ToggleButton.Row
            onValueChange={(newValue) =>
              setUserStatus(newValue as UserStatusProp)
            }
            value={userStatus}
          >
            <ToggleButton
              icon={() => <Fontisto name="bookmark-alt" size={20} />}
              value="booked"
            />
            <ToggleButton
              icon={() => <Fontisto name="bookmark" size={20} />}
              value="unbooked"
            />
          </ToggleButton.Row>
        </View>
        <ArrowPressable
          title="John"
          text="Show Profile"
          Icon={
            <Image
              source={DummyProfileImage}
              className="h-12 w-12 rounded-full aspect-square object-cover"
              alt="Profile Image"
              width={48}
              height={48}
            />
          }
          onPress={handleShowProfile}
        />
        {userRole === "parent" && (
          <ChildrenProfilesSection children={CHILDREN} />
        )}
        {userRole === "teacher" && <PayoutSection />}
        <SettingsSection />
        <SupportSection />
        <LegalSection />
        <Button
          mode="outlined"
          textColor="#000"
          contentStyle={{ height: 56 }}
          theme={{ roundness: 100 }}
          onPress={handleLogout}
        >
          Logout
        </Button>
      </ScreenContainer>
    </ScrollView>
  );
};

export default Profile;

const CHILDREN = [
  {
    name: "Sarah",
    level: 4,
    image: AvatarPlaceholder,
  },
  {
    name: "Jane",
    level: 2,
    image: DummyProfileImage,
  },
];
