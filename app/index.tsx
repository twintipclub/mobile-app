import { useRef, useState } from "react";
import { Link } from "expo-router";
import { Dimensions, Image, Pressable, View } from "react-native";
import { Button } from "react-native-paper";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import Tab from "@/components/WelcomeTabs/Tab";
import LoginSignupActionSheet from "@/components/auth/LoginSignupActionSheet";
import BookYourSessions from "@/assets/images/book-your-session.jpg";
import Logo from "@/assets/images/logo.png";
import StayOnTrack from "@/assets/images/stay-on-track.jpg";
import TrackYourProgress from "@/assets/images/track-your-progress.jpg";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export default function Index() {
  const ref = useRef<ICarouselInstance>(null);
  const [tab, setTab] = useState(0);
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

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
        className="absolute left-4 top-[55px] z-10 h-12"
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

      {/*FIXME:  Temporarily Pressable for navigating to home page*/}
      <View className="absolute right-4 top-[55px] z-10 flex flex-row items-center gap-2 rounded-full bg-white px-4 py-2">
        <Link href={"/home"}>Home Page</Link>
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
        // action="secondary"
        mode="contained-tonal"
        onPress={handleAuthOpen}
        buttonColor="#fff"
        contentStyle={{ height: 56 }}
        style={{
          position: "absolute",
          insetInline: 16,
          bottom: 34,
          justifyContent: "center",
        }}
        theme={{ roundness: 100 }}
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
