import React from "react";
import { Image, ImageSourcePropType, ImageStyle } from "react-native";
import { cn } from "@/lib/cn";

interface AvatarProps {
  uri?: string;
  source?: ImageSourcePropType;
  size?: number;
  style?: ImageStyle;
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  uri,
  source,
  size = 50,
  style,
  className,
}) => {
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
      className={cn("bg-white", className)}
    />
  );
};

export default Avatar;
