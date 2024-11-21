import {
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useFormikContext } from "formik";

interface Props {
  name: string;
  label: string;
  value: string;
  selected: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  labelClassName?: string;
  radioStyle?: StyleProp<ViewStyle>;
  radioCircleStyle?: StyleProp<ViewStyle>;
}

export default function RadioButton<FormValues>({
  name,
  label,
  selected,
  value,
  containerStyle = {},
  labelClassName,
  radioStyle,
  radioCircleStyle,
}: Props) {
  const { handleChange, values } = useFormikContext<FormValues>();

  const handleSelect = () => {
    handleChange(name)(value);
  };

  return (
    <TouchableOpacity
      style={[
        {
          flexDirection: "row",
          paddingBlock: 18.5,
          justifyContent: "space-between",
          alignItems: "center",
        },
        containerStyle,
      ]}
      onPress={handleSelect}
    >
      <Text
        className={`text-base font-roboto-500 font-medium leading-[18.75px] tracking-wide ${labelClassName}`}
      >
        {label}
      </Text>

      <View
        className="items-center justify-center rounded-full border-2 border-black bg-white"
        style={[{ width: 20, height: 20 }, radioStyle]}
      >
        <View
          className={`rounded-full bg-black ${selected ? "opacity-100" : "opacity-0"} transition-opacity`}
          style={[
            { width: 10, height: 10, backgroundColor: "#000" },
            radioCircleStyle,
          ]}
        />
      </View>
    </TouchableOpacity>
  );
}
