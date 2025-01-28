import { View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import HomeSection from "@/components/home/HomeSection";
import LinkItem from "@/components/home/LinkItem";
import { PhoneNumberIcon } from "@/constants/icons";

export const GoogleMap = () => {
  return (
    <HomeSection
      title={"Where to find us"}
      subtitle={`Directions to the Fareya Mzaar ski resort slopes`}
    >
      <View className={`gap-4 bg-white p-4 rounded-lg`}>
        <View className="w-[329px] h-[329px] rounded-lg overflow-hidden">
          <MapView
            provider={PROVIDER_GOOGLE}
            style={{ width: "100%", height: "100%" }}
            initialRegion={{
              latitude: 33.88863,
              longitude: 35.49548,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            <Marker
              coordinate={{
                latitude: 33.88863,
                longitude: 35.49548,
              }}
            />
          </MapView>
        </View>
        <LinkItem
          icon={<PhoneNumberIcon />}
          title={"Contact us for directions"}
        />
      </View>
    </HomeSection>
  );
};
