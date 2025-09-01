import { Link } from "expo-router";
import { Text, View } from "react-native";
import { cn } from "@/lib/cn";

interface NoDataProps {
  text?: string;
  goBackText?: string;
  containerClassName?: string;
  textClassName?: string;
  goBackClassName?: string;
  hrefBackText?: string;
}

export default function NoData({
  text = "No Data Found",
  goBackText = "Go Back",
  hrefBackText = "..",
  containerClassName,
  textClassName,
  goBackClassName,
}: NoDataProps) {
  return (
    <View
      className={cn(
        "flex flex-1 gap-4 justify-center items-center my-10",
        containerClassName,
      )}
    >
      <Text
        className={cn("text-3xl font-roboto-500 font-medium", textClassName)}
      >
        {text}
      </Text>
      {!!goBackText && (
        <Link
          href={hrefBackText as any}
          className={cn("text-xl underline", goBackClassName)}
        >
          {goBackText}
        </Link>
      )}
    </View>
  );
}
