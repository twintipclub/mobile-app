// @ts-nocheck
import React from "react";
import { Text, View } from "react-native";
import ProfileInfo from "@/components/common/ProfileInfo";
import { BookingConfirmationSheetProps } from "@/components/notifications/BookingConfirmationSheet/parts/types";
import { SocialLeaderboardIcon, TranslateIcon } from "@/constants/icons";

export const InstructorProfile: React.FC<{
  instructor: BookingConfirmationSheetProps["instructor"];
}> = ({ instructor }) => (
  <View className="gap-4">
    <Text className="text-base text-[20px] font-roboto-700 font-medium text-black">
      About the instructor
    </Text>
    <ProfileInfo info={instructor} />
    <View className="gap-2">
      <View className="flex flex-row gap-4">
        <TranslateIcon />
        <Text className="text-base font-roboto-500 font-medium text-black">
          {instructor.languages.join(" | ")}
        </Text>
      </View>
      {instructor.certifications.map((cert, index) => (
        <View key={index} className="flex flex-row gap-4">
          <SocialLeaderboardIcon />
          <Text className="text-base font-roboto-500 font-medium text-black">
            {cert}
          </Text>
        </View>
      ))}
    </View>
  </View>
);

export default InstructorProfile;
