import { useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import dayjs from "dayjs";
import { useFormikContext } from "formik";
import DateCalenderActionSheet from "@/components/common/DateCalenderActionSheet";
import SectionTitle from "@/components/common/SectionTitle";
import { FormValues } from "./FormTypes";

function DatePreview({ date, label }: { date: dayjs.Dayjs; label: string }) {
  return (
    <View className="gap-[5px] grow items-center">
      <Text className="text-xl font-bold font-roboto-700 tracking-wide">
        {date.get("D")} {date.format("MMMM")}
      </Text>
      <Text className="text-sm font-roboto-400 tracking-wide">{label}</Text>
    </View>
  );
}

export default function DateSection() {
  const { values, setFieldValue } = useFormikContext<FormValues>();
  const { fromDate, toDate } = values;
  const fromToDateRef = useRef<BottomSheetModalMethods>(null);

  const handleOpenFromToDatePicker = () => {
    fromToDateRef.current?.present();
  };

  return (
    <View>
      <View className="gap-4">
        <SectionTitle
          title="Select Period"
          description="What would be the period you will be attending the ski sessions"
        />

        <Pressable
          onPress={handleOpenFromToDatePicker}
          className="p-4 bg-[#f5f5f5] flex-row items-center rounded-xl"
        >
          <DatePreview label="From" date={fromDate} />
          <Text className="text-2xl font-roboto-400 tracking-wide">-</Text>
          <DatePreview label="To" date={toDate} />
        </Pressable>
      </View>

      <DateCalenderActionSheet
        ref={fromToDateRef}
        title="Select To Date"
        pickerProps={{
          mode: "range",
          startDate: fromDate,
          endDate: toDate,
          onChange: ({ startDate, endDate }) => {
            setFieldValue("fromDate", dayjs(startDate));
            setFieldValue("toDate", dayjs(endDate));
          },
          minDate: dayjs().subtract(1, "day"),
        }}
      />
    </View>
  );
}
