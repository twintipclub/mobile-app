import { router } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";
import { ToggleButton } from "react-native-paper";
import { getAvatarImage } from "@/lib/getAvatarImage";
import {
  FontAwesome5,
  Fontisto,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-root-toast";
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
import { loginAsTeacher } from "@/services/auth/loginAsTeacher";
import { getMe } from "@/services/profile/getMe";
import { useApiMutation } from "@/hooks/useApiMutation";
import { UserStatusProp, useUser } from "@/store/user-context";

const Profile = () => {
  const { userStatus, setUserStatus, user, patchUser } = useUser();
  const handleShowProfile = () => {
    router.push({
      pathname: "/user/[id]",
      params: { id: user?.id || "" },
    });
  };

  const { mutate } = useApiMutation({
    mutationKey: ["login-as-Coach"],
    mutationFn: loginAsTeacher,
  });

  const meMutate = useApiMutation({
    mutationKey: ["get-me"],
    mutationFn: getMe,
  });

  const handleLoginAsCoach = async () => {
    mutate(
      {},
      {
        onSuccess: async (data) => {
          const coachToken = data?.data.relationships.token.attributes.token;
          console.log("Switched to Coach with token:", coachToken);

          const currentToken = await AsyncStorage.getItem("token");
          const existingUserToken = await AsyncStorage.getItem("userToken");

          console.log(" Current token before switch:", currentToken);
          console.log(" Existing userToken:", existingUserToken);
          console.log(" New coachToken:", coachToken);
          if (
            !existingUserToken &&
            currentToken &&
            JSON.parse(currentToken) !== coachToken
          ) {
            await AsyncStorage.setItem("userToken", currentToken);
            console.log(" Saved userToken successfully.");
          } else {
            console.log(
              " Skipped saving userToken (already exists or same as coach).",
            );
          }
          await AsyncStorage.setItem("coachToken", JSON.stringify(coachToken));
          await AsyncStorage.setItem("token", JSON.stringify(coachToken));

          patchUser({
            role: "coach",
            token: coachToken,
            id: JSON.parse(data.data.relationships.profile.id.toString()),
            firstName: data.data.relationships.profile.attributes.firstname,
            lastName: data.data.relationships.profile.attributes.lastname,
            email: data.data.relationships.profile.attributes.email,
            phone: data.data.relationships.profile.attributes.phoneNumber,
            avatar: data.data.relationships.profile.relationships.avatar,
            homeDistrict:
              data.data.relationships.profile.attributes.district ?? "",
            homeCity: data.data.relationships.profile.attributes.city ?? "",
            homeAddress: data.data.relationships.profile.attributes.address,
          });

          const tokenAfter = await AsyncStorage.getItem("token");
          const userTokenAfter = await AsyncStorage.getItem("userToken");
          console.log("🧾 After switch → token:", tokenAfter);
          console.log("🧾 After switch → userToken:", userTokenAfter);

          console.log("user from handle Login As Coach", user);
        },

        onError: (error) => {
          Toast.show(
            "Something went wrong while logging in as a coach, please try again later",
            {
              duration: Toast.durations.LONG,
              position: Toast.positions.BOTTOM,
              backgroundColor: "red",
              textColor: "white",
            },
          );
          console.error(" Error from Mutate Login as a coach:", error);
        },
      },
    );
  };

  const handleUserRole = async () => {
    try {
      const originalUserToken = await AsyncStorage.getItem("userToken");
      const currentToken = await AsyncStorage.getItem("token");
      console.log(
        "--------------------------------------------------------------------------------",
      );
      console.log(" Switching back to user...");
      console.log(" Current token before switch:", currentToken);
      console.log(" Stored userToken:", originalUserToken);

      if (originalUserToken) {
        await AsyncStorage.setItem("token", originalUserToken);

        meMutate.mutate(
          {},
          {
            onSuccess: (data) => {
              console.log("data after switung to user ", data);

              patchUser({
                role: "user",
                token: JSON.parse(originalUserToken),
                id: data.id,
                firstName: data.firstName,
                lastName: data.lastName,
                avatar: data.avatar,
              });
              console.log(" Successfully switched back to user.");
            },
            onError: (error) => {
              Toast.show(
                "Something went wrong while switching back to user, please try again later",
                {
                  duration: Toast.durations.LONG,
                  position: Toast.positions.BOTTOM,
                  backgroundColor: "red",
                  textColor: "white",
                },
              );
              console.log("some thing went wrong in switching to user.", error);
            },
          },
        );
      } else {
        console.warn(" No original user token found.");
      }

      await AsyncStorage.setItem("userRole", "user");

      const tokenAfter = await AsyncStorage.getItem("token");
      const userTokenAfter = await AsyncStorage.getItem("userToken");
      console.log(" After switch → token:", tokenAfter);
      console.log(" After switch → userToken:", userTokenAfter);

      console.log("user from handle user Role", user);
    } catch (error) {
      console.error(" Error while switching back to user:", error);
    }
  };

  const handleAthleteRole = async () => {
    await AsyncStorage.setItem("userRole", "athlete");
  };
  console.log("user from the body", user);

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
              onPress={() => handleLoginAsCoach()}
            />
            <ToggleButton
              icon={() => <Fontisto name="person" size={20} />}
              value="user"
              onPress={() => handleUserRole()}
            />
            <ToggleButton
              icon={() => <MaterialCommunityIcons name="baby-face" size={20} />}
              value="athlete"
              onPress={() => handleAthleteRole()}
            />
          </ToggleButton.Row>
          <Divider size={10} />
          <Text className="text-lg font-roboto-400">
            (tomorrow | none | review/past) home session
          </Text>
          <Text className="text-base font-roboto-400">
            No past/review for parent/child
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
              source={
               user?.avatar?.attributes?.avatar && user?.avatar?.attributes?.avatar !== ""
                  ? { uri: user?.avatar?.attributes?.avatar }
                  : getAvatarImage(user?.avatar?.attributes?.avatar)
              }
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
