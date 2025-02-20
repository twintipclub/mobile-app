import { Dimensions, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import LogoImage from "@/assets/images/logo.png";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

function SplashScreen() {
  return (
    <LinearGradient
      colors={["#0471AF", "#FDCF09"]}
      className="justify-center items-center"
      style={{
        height: screenHeight,
        width: screenWidth,
      }}
    >
      <Image
        source={LogoImage}
        style={{
          width: screenWidth / 2,
          objectFit: "contain",
        }}
      />
    </LinearGradient>
  );
}

export default SplashScreen;
