import React from "react";
import { ScrollView } from "react-native";
import HomeHeaderMap from "@/components/home/HomeHeader/map";
import HomeSectionsMap from "@/components/home/sections/map";

const Home = () => {
  return (
    <ScrollView>
      <HomeHeaderMap />
      <HomeSectionsMap />
    </ScrollView>
  );
};

export default Home;
