import React from "react";
import { ScrollView, View } from "react-native";
import TeacherInfo from "@/components/user/TeacherInfo";
import TeacherStats from "@/components/user/TeacherStats";
import UserBanner from "@/components/user/UserBanner";

const Teacher = () => {
  return (
    <ScrollView>
      <View className="gap-8 pb-[93px]">
        <UserBanner />
        <TeacherStats />
        <TeacherInfo />
      </View>
    </ScrollView>
  );
};

export default Teacher;
