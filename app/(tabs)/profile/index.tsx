import { router } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";
import { ToggleButton } from "react-native-paper";
import { getAvatarImage } from "@/lib/getAvatarImage";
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
import LogoutButton from "@/components/profile/LogoutButton";
import MyBookingsSection from "@/components/profile/MyBookingsSection";
import PayoutSection from "@/components/profile/PayoutSection";
import SettingsSection from "@/components/profile/SettingsSection";
import SupportSection from "@/components/profile/SupportSection";
import { UserStatusProp, useUser } from "@/store/user-context";

const Profile = () => {
  const { userStatus, setUserStatus, user, patchUser } = useUser();

  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: user?.id || "" },
    });
  };

  return (
    <ScrollView>
      <ScreenContainer className="gap-8">
        <Text className="text-[32px] font-roboto-700 font-bold leading-[37.5px]">
          Profile
        </Text>
        {/* FIXME: Temp Radio Buttons For Managing Index Roles */}
        <View className="items-center justify-center gap-2">
          <Text className="text-lg font-roboto-400">
            User Role (teacher | parent | child)
          </Text>
          <ToggleButton.Row
            onValueChange={(value) => patchUser({ role: value as UserRole })}
            value={user?.role ? user.role : ""}
          >
            <ToggleButton
              icon={() => <FontAwesome5 name="chalkboard-teacher" size={20} />}
              value="coach"
            />
            <ToggleButton
              icon={() => <Fontisto name="person" size={20} />}
              value="user"
            />
            <ToggleButton
              icon={() => <MaterialCommunityIcons name="baby-face" size={20} />}
              value="athlete"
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
            <ToggleButton
              icon={() => <Fontisto name="adjust" size={20} />}
              value="review"
            />
          </ToggleButton.Row>
        </View>
        <ArrowPressable
          title={user?.firstName}
          text="Show Profile"
          Icon={
            <Image
              source={getAvatarImage(user?.avatar)}
              className="h-12 w-12 rounded-full aspect-square object-cover"
              alt="Profile Image"
              width={48}
              height={48}
            />
          }
          onPress={handleShowProfile}
        />
        {user?.role === "user" && (
          <>
            <ChildrenProfilesSection />
            <MyBookingsSection />
          </>
        )}
        {user?.role === "coach" && <PayoutSection />}
        <SettingsSection />
        <SupportSection />
        <LegalSection />

        <LogoutButton />
      </ScreenContainer>
    </ScrollView>
  );
};

export default Profile;
