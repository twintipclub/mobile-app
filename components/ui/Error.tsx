import { Link } from "expo-router";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";

interface NoDataProps {
  text?: string;
  goBackText?: string;
  containerClassName?: string;
  textClassName?: string;
  goBackClassName?: string;
}

export default function Error({
  text = "Something went wrong!",
  goBackText = "Go Back",
  containerClassName,
  textClassName,
  goBackClassName,
}: NoDataProps) {
  return (
    <View
      className={cn(
        "flex flex-1 gap-4 justify-center items-center",
        containerClassName,
      )}
    >
      <Text
        className={cn(
          "text-3xl text-error-500 font-roboto-500 font-medium",
          textClassName,
        )}
      >
        {text}
      </Text>
      {!!goBackText && (
        <Link href=".." className={cn("text-xl underline", goBackClassName)}>
          {goBackText}
        </Link>
      )}
    </View>
  );
}
