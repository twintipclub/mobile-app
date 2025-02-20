import { useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import Avatar from "@/components/common/Avatar";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import TitleHeader from "@/components/common/TitleHeader";
import Button from "@/components/ui/Button";
import { CheckMarkIcon, StarIcon } from "@/constants/icons";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export default function PreferredTrainers() {
  const [selectedTrainers, setSelectedTrainers] = useState<number[]>([1, 2, 3]);

  const handleSelectTrainer = (id: number) => () => {
    if (id === -1) {
      // When id is -1, select only "all"
      setSelectedTrainers([-1]);
    } else {
      setSelectedTrainers((prev) => {
        if (prev.includes(-1)) {
          // If "all" is selected, deselect "all" and select the new trainer
          return [id];
        } else if (prev.includes(id)) {
          // If the trainer is already selected, deselect it
          return prev.filter((trainerId) => trainerId !== id);
        } else {
          // Otherwise, add the trainer to the list of selected trainers
          return [...prev, id];
        }
      });
    }
  };

  const handleConfirm = () => {
    router.push("/booking/checkout");
  };

  return (
    <ScrollView>
      <ScreenContainer className="justify-between gap-8 bg-white">
        <TitleHeader
          title="Preferred Trainers"
          description="Select your preferred trainers and we will do our best to find match you with them"
        />

        <View className="flex-row gap-4 justify-between flex-wrap">
          {TRAINERS_PREFERENCES_DATA.map((trainer) => (
            <Pressable
              key={`trainer-${trainer.id}`}
              className="items-center p-4 w-[47%] bg-[#f5f5f5] rounded-xl justify-between gap-2.5"
            >
              <View className="gap-4 items-center">
                <Avatar source={trainer.image} size={48} />
                {!!trainer.rating && (
                  <View className="flex flex-row items-center justify-center">
                    <StarIcon width={16} height={16} />
                    <Text className="text-center font-medium font-roboto-500 text-sm tracking-wide">
                      {trainer.rating}
                    </Text>
                  </View>
                )}
                <Text className="text-center font-bold font-roboto-700 tracking-wide text-base">
                  {trainer.name}
                </Text>
                {!!trainer.classType && (
                  <Text className="text-center text-[#979797] text-sm font-roboto-400 tracking-wide">
                    {trainer.classType}
                  </Text>
                )}
              </View>
              <Button
                containerClassName={
                  selectedTrainers.includes(trainer.id)
                    ? "bg-black"
                    : "bg-primary-500"
                }
                contentStyle={{ height: 42 }}
                textColor="#fff"
                onPress={handleSelectTrainer(trainer.id)}
              >
                <View className="gap-4 flex-row items-center">
                  {selectedTrainers.includes(trainer.id) ? (
                    <CheckMarkIcon />
                  ) : null}
                  <Text className="text-center text-sm text-white font-roboto-500 font-medium tracking-wide">
                    {selectedTrainers.includes(trainer.id)
                      ? "Selected"
                      : "Select"}
                  </Text>
                </View>
              </Button>
            </Pressable>
          ))}
        </View>

        <View className="gap-4">
          <Divider className="-mx-4" />
          <Button
            containerClassName="bg-primary-500"
            textColor="#fff"
            onPress={handleConfirm}
          >
            Confirm
          </Button>
        </View>
      </ScreenContainer>
    </ScrollView>
  );
}

const TRAINERS_PREFERENCES_DATA = [
  {
    id: -1,
    name: "No Preference",
    image: AvatarPlaceholder,
  },
  {
    id: 1,
    name: "Charbei Doe",
    image: DummyProfileImage,
    classType: "Alpine Ski",
    rating: "4.0",
  },
  {
    id: 2,
    name: "Charbei Doe",
    image: DummyProfileImage,
    classType: "Alpine Ski",
    rating: "4.0",
  },
  {
    id: 3,
    name: "Charbei Doe",
    image: DummyProfileImage,
    classType: "Alpine Ski",
    rating: "4.0",
  },
];
