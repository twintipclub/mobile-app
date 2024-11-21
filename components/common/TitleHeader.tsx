import { useNavigation } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { ArrowBackIcon, CloseIcon } from "@/constants/icons";

interface Props {
  title: string;
  description?: string;
  handleClose?: () => void;
  onGoBack?: () => void;
  className?: string;
}

export default function TitleHeader({
  title,
  description,
  handleClose,
  onGoBack,
  className,
}: Props) {
  const { goBack } = useNavigation();

  const handleGoBack = () => {
    if (onGoBack) {
      onGoBack();
      return;
    }
    goBack();
  };

  return (
    <View className={className}>
      <View className="mb-4 flex-row justify-between">
        <Pressable className="h-6 w-6 pl-1.5" onPress={handleGoBack}>
          <ArrowBackIcon />
        </Pressable>

        {handleClose && (
          <Pressable className="h-6 w-6 pr-1.5" onPress={handleClose}>
            <CloseIcon />
          </Pressable>
        )}
      </View>

      <View className="gap-[5px]">
        <Text className="text-[32px] font-roboto-700 font-bold leading-[37.5px]">
          {title}
        </Text>
        {description && (
          <Text className="text-[16px] font-roboto-400 leading-[18.75px]">
            {description}
          </Text>
        )}
      </View>
    </View>
  );
}
