import { useEffect, useRef, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Dimensions, Image, Pressable, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import Toast from "react-native-root-toast";
import Tab from "@/components/WelcomeTabs/Tab";
import LoginSignupActionSheet from "@/components/auth/LoginSignupActionSheet";
import SplashScreenComponent from "@/components/common/SplashScreen";
import Button from "@/components/ui/Button";
import { loginWithQRWithToken } from "@/services/QR-Login/loginWithQRWithToken";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useUser } from "@/store/user-context";
import BookYourSessions from "@/assets/images/book-your-session.jpg";
import Logo from "@/assets/images/logo.png";
import StayOnTrack from "@/assets/images/stay-on-track.jpg";
import TrackYourProgress from "@/assets/images/track-your-progress.jpg";
import { getMe } from "@/services/profile/getMe";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export default function Index() {
  const ref = useRef<ICarouselInstance>(null);
  const [tab, setTab] = useState(0);
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);
  const [childId, setChildId] = useState<string | number>(null);
  const { token } = useLocalSearchParams<{ token: string }>();
  console.log("Token from params:", token);
  const { mutate, isPending } = useApiMutation({
    mutationFn: loginWithQRWithToken,
  });
  const { patchUser } = useUser();

    const meMutate = useApiMutation({
      mutationKey: ["get-me"],
      mutationFn: getMe,
    });

  useEffect(() => {
    if (token) {
      mutate(
        { token: token },
        {
          onSuccess: async (data) => {
            // if (data.data.relationships.token.attributes.token) {
            //   const stringifiedUserToken = JSON.stringify(data.data.relationships.token.attributes.token);
            //   await AsyncStorage.setItem("userToken", data.data.relationships.token.attributes.token);
            //   await AsyncStorage.setItem("token", data.data.relationships.token.attributes.token);
            //   // if (data.data.relationships.token.attributes.token) {
            //   //   // const stringifiedUserToken = JSON.stringify(data.token);
            //   //   await AsyncStorage.setItem(
            //   //     "userToken",
            //   //     data.data.relationships.token.attributes.token,
            //   //   );
            //   //   await AsyncStorage.setItem(
            //   //     "token",
            //   //     data.data.relationships.token.attributes.token,
            //   //   );
            // }
            // patchUser(data);
            // console.log();
            // console.log("data", data.data.type);
            // patchUser({
            //   role: "athlete",
            //   token: JSON.parse(data.data.relationships.token.attributes.token),
            //   id: data.data.relationships.profile.id,
            //   firstName: data.data.relationships.profile.attributes.firstname,
            //   lastName: data.data.relationships.profile.attributes.firstname,
            //   avatar: data.data.relationships.profile.relationships.avatar,
            // });

            await AsyncStorage.setItem(
              "userToken",
              JSON.stringify(data.data.relationships.token.attributes.token),
            );

            await AsyncStorage.setItem(
              "token",
              JSON.stringify(data.data.relationships.token.attributes.token),
            );
            setChildId(data.data.relationships.profile.id);

            await AsyncStorage.setItem("userRole", "athlete");
            const athleteToken = await AsyncStorage.getItem("token");
            if (athleteToken) {
              console.log("enter the get me with token", athleteToken);

              await AsyncStorage.setItem("token", athleteToken);
              
              meMutate.mutate(
                {},
                {
                  onSuccess: (data) => {
                    console.log("data after switching to child ", data);

                    patchUser({
                      role: "athlete",
                      token: athleteToken,
                      id: Number(childId),
                      firstName: data.firstName,
                      lastName: data.lastName,
                      avatar: data.avatar,
                    });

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
                    console.log(
                      "some thing went wrong in switching to athlete.",
                      error,
                    );
                  },
                },
              );
            } else {
              console.warn(" No original user token found.");
            }

            router.push("/(tabs)/home");
          },
          onError: (error) => {
            console.log("token", token);
            console.error("Login failed:", error);
            // Toast.show(`Invalid login link. ${error}`, {
            //   duration: Toast.durations.LONG,
            //   position: Toast.positions.BOTTOM,
            //   backgroundColor: "red",
            //   textColor: "white",
            // });
          },
        },
      );
    }
  }, [token, mutate, patchUser]);

  if (isPending) return <SplashScreenComponent />;

  const onPressPagination = (index: number) => () => {
    ref.current?.scrollTo({
      /**
       * Calculate the difference between the current index and the target index
       * to ensure that the carousel scrolls to the nearest index
       */
      count: index - tab,
      animated: true,
    });
  };

  const handleAuthOpen = () => {
    BottomSheetModalRef.current?.present();
  };

  return (
    <View className="relative flex h-full items-center justify-center">
      <Image
        source={Logo}
        className="absolute left-4 top-[55px] z-10 h-12 w-[85.671px]"
        width={85.671}
        height={48}
        alt="logo"
      />

      <View className="absolute inset-x-4 top-[119px] z-10 flex flex-row items-center gap-2">
        <Pressable
          className={`h-1 grow rounded-[9px] bg-white ${tab !== 0 && "opacity-50"} transition-opacity`}
          onPress={onPressPagination(0)}
        />
        <Pressable
          className={`h-1 grow rounded-[9px] bg-white ${tab !== 1 && "opacity-50"} transition-opacity`}
          onPress={onPressPagination(1)}
        />
        <Pressable
          className={`h-1 grow rounded-[9px] bg-white ${tab !== 2 && "opacity-50"} transition-opacity`}
          onPress={onPressPagination(2)}
        />
      </View>

      <Carousel
        ref={ref}
        width={width}
        height={height}
        data={data}
        onProgressChange={(offsetProgress: number, absoluteProgress: number) =>
          setTab(
            Math.round(absoluteProgress) > 2 ? 0 : Math.round(absoluteProgress),
          )
        }
        renderItem={({ index, item }) => (
          <Tab
            {...item}
            key={`welcome-tab-${index}`}
            darkOverlay={index === data.length}
          />
        )}
      />

      <Button
        onPress={handleAuthOpen}
        labelStyle={{ color: "#000" }}
        containerClassName="absolute bottom-8 inset-x-4 bg-white"
      >
        Get Started
      </Button>
      <LoginSignupActionSheet ref={BottomSheetModalRef} />
    </View>
  );
}

const data = [
  {
    title: "Book your sessions",
    description:
      "The simplest way to book ski session with out top of the line certified instructors",
    backgroundImage: BookYourSessions,
  },
  {
    title: "Track Your Progress",
    description:
      "You will be able to track your progress thought your ski journey",
    backgroundImage: TrackYourProgress,
  },
  {
    title: "Stay on track",
    description:
      "The simplest way to book ski session with out top of the line certified instructorsOut top of the line instructors will make sure to keep you on track to meet your goals",
    backgroundImage: StayOnTrack,
  },
];
