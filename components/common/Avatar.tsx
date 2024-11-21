import React from "react";
import { Image, ImageSourcePropType, ImageStyle } from "react-native";

interface AvatarProps {
  uri?: string;
  source?: ImageSourcePropType;
  size?: number;
  style?: ImageStyle;
}

const Avatar: React.FC<AvatarProps> = ({ uri, source, size = 50, style }) => {
  return (
    <Image
      width={size}
      height={size}
      source={source ? source : { uri }}
      style={[
        {
          borderRadius: size / 2,
          width: size,
          height: size,
          objectFit: "cover",
        },
        style,
      ]}
    />
  );
};

export default Avatar;
