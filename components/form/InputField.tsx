import { ReactNode, useRef, useState } from "react";
import {
  InputModeOptions,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { cn } from "@/lib/cn";
import { Ionicons } from "@expo/vector-icons";
import { useFormikContext } from "formik";
import { colors } from "@/constants/constants";
import { LebanonIcon } from "@/constants/icons";

interface Props<FormValues> {
  Icon?: ReactNode;
  label: string;
  name: NestedKeyOf<FormValues> & { isValidationTriggered?: boolean };
  type?: "text" | "phone" | "number";
  inputMode?: InputModeOptions;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  codeClassName?: string;
  iconClassName?: string;
  validateOnMount?: boolean;
  readOnly?: boolean;
  onPress?: () => void;
  formatValue?: (value: unknown) => string;
  onChangeText?: (text: string) => void;
}

export default function InputField<FormValues>({
  Icon,
  label,
  name,
  type = "text",
  inputMode,
  className = "",
  inputClassName = "",
  labelClassName = "",
  codeClassName = "",
  iconClassName = "",
  validateOnMount = false,
  readOnly,
  onPress,
  formatValue,
  onChangeText,
}: Props<FormValues>) {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);
  const { errors, handleChange, values, dirty, touched, setTouched } =
    useFormikContext<FormValues & { isValidationTriggered?: boolean }>();

  const isValid =
    !errors[name as keyof FormValues] &&
    ((values?.isValidationTriggered && dirty) || validateOnMount);
  const isInValid =
    !!errors[name as keyof FormValues] && touched[name as keyof FormValues];

  const FeedbackIcon = () => {
    if (isValid)
      return (
        <Ionicons name="checkmark" size={24} color={colors.success[500]} />
      );
    if (isInValid)
      return <Ionicons name="close" size={24} color={colors.error[500]} />;
    return Icon;
  };

  const handleInputChange = (value: string) => {
    if (type === "text" || type === "phone") return handleChange(name)(value);

    if (
      !isNaN(Number(value)) &&
      (inputMode === "decimal" || inputMode === "numeric")
    )
      return handleChange(name)(value);
  };

  const handleContainerPress = () => {
    setTouched({ ...touched, [name as string]: true });
    onPress?.();
    inputRef.current?.focus();
  };

  return (
    <Pressable
      className={cn(
        "group relative flex h-[72px] flex-row items-center gap-2 rounded-xl border-2 px-6 transition-colors",
        isFocused ? "z-10 border-neutral-500" : "border-[#C4C4C4]",
        isInValid ? "z-10 border-error-500" : "",
        isValid ? "z-10 border-success-500" : "",
        className,
      )}
      onPress={handleContainerPress}
    >
      {type === "phone" && (
        <View
          className={cn(
            "flex h-full w-[90px] items-center gap-2 border-r-2 py-4 pr-6",
            isFocused ? "border-neutral-500" : "border-[#C4C4C4]",
            isInValid ? "border-error-500" : "",
            isValid ? "border-success-500" : "",
            codeClassName,
          )}
        >
          <Text className="text-xs font-roboto-500 font-medium text-[#C4C4C4]">
            Country code
          </Text>
          <View className="flex flex-row items-center gap-2">
            <LebanonIcon />
            <Text className="font-medium font-roboto-500">+961</Text>
          </View>
        </View>
      )}

      <View
        className={`relative flex h-full grow justify-end ${type === "phone" ? "pl-6" : ""}`}
      >
        <TextInput
          ref={inputRef}
          value={`${formatValue ? formatValue(values[name as keyof FormValues]) : values[name as keyof FormValues]}`}
          onChangeText={(text) => {
            handleInputChange(text);
            onChangeText?.(text); // ✅ تنفيذ البروب الإضافي لو موجود
          }}
          className={cn(
            "h-16 border-2 border-none border-transparent bg-transparent text-base font-roboto-500 w-full font-medium text-black outline-none max-w-60",
            type === "phone" ? "max-w-32" : "",
            inputClassName,
          )}
          inputMode={inputMode}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            setTouched({ ...touched, [name as string]: true });
          }}
          cursorColor={colors.primary[500]}
          readOnly={readOnly}
        />

        <Text
          className={cn(
            "absolute left-0 top-1/2 w-32 -translate-y-1/2 font-roboto-500 font-medium text-[#C4C4C4] transition-all",
            isFocused || values[name as keyof FormValues]
              ? "-translate-y-6 text-xs"
              : "-translate-y-1/2",
            labelClassName,
          )}
        >
          {label}
        </Text>
      </View>

      <View className="flex flex-row items-center justify-end gap-4 w-240">
        <Text
          className={`text-xs font-roboto-500 font-medium text-error-500 ${isInValid ? "opacity-100" : "opacity-0"}`}
        >
          {(errors[name] as string) || "Format"}
        </Text>
        {Icon && (
          <View
            className={cn("w-6 h-6 justify-center items-center", iconClassName)}
          >
            <FeedbackIcon />
          </View>
        )}
      </View>
    </Pressable>
  );
}
