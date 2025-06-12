import { useEffect, useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import dayjs from "dayjs";
import { useFormikContext } from "formik";
import DateCalenderActionSheet from "@/components/common/DateCalenderActionSheet";
import SectionTitle from "@/components/common/SectionTitle";
import { FormValues } from "./FormTypes";
import IsRangeSwitch from "./IsRangeSwitch";

function DatePreview({ date, label }: { date?: dayjs.Dayjs; label: string }) {
  return (
    <View className="gap-[5px] grow items-center">
      <Text className="text-xl font-bold font-roboto-700 tracking-wide">
        {date?.get("D")} {date?.format("MMMM")}
      </Text>
      <Text className="text-sm font-roboto-400 tracking-wide">{label}</Text>
    </View>
  );
}

export default function DateSection() {
  const { values, setFieldValue } = useFormikContext<FormValues>();
  const { fromDate, toDate, dates, isRange } = values;
  const fromDateRef = useRef<BottomSheetModalMethods>(null);
  const fromToDateRef = useRef<BottomSheetModalMethods>(null);

  useEffect(() => {
    if (
      values.isRange &&
      (fromDate.isAfter(toDate) || fromDate.isSame(toDate))
    ) {
      setFieldValue("toDate", fromDate.add(1, "day"));
    }
  }, [fromDate, setFieldValue, toDate, values.isRange]);

  const handleOpenFromDatePicker = () => {
    fromDateRef.current?.present();
  };

  const handleOpenFromToDatePicker = () => {
    fromToDateRef.current?.present();
  };

  return (
    <View>
      <View className="gap-4">
        <SectionTitle
          title="Date"
          description="What would be the period you will be teaching the ski sessions"
          TitleRightComponent={<IsRangeSwitch />}
        />

        <Pressable
          onPress={
            values.isRange
              ? handleOpenFromToDatePicker
              : handleOpenFromDatePicker
          }
          className="p-4 bg-[#f5f5f5] flex-row items-center rounded-xl"
        >
          <DatePreview label="From" date={isRange ? fromDate : dates.at(0)} />
          <Text className="text-2xl font-roboto-400 tracking-wide">-</Text>
          <DatePreview label="To" date={isRange ? toDate : dates.at(-1)} />
        </Pressable>
      </View>

      <DateCalenderActionSheet
        ref={fromDateRef}
        title="By Date"
        pickerProps={{
          mode: "multiple",
          dates: dates,
          onChange: ({ dates }) => {
            setFieldValue(
              "dates",
              dates.map((date) => dayjs(date)),
            );
          },
          minDate: dayjs().add(1, "day").startOf("day"),
        }}
      />

      <DateCalenderActionSheet
        ref={fromToDateRef}
        title="Select Period"
        pickerProps={{
          mode: "range",
          startDate: fromDate,
          endDate: toDate,
          onChange: ({ startDate, endDate }) => {
            setFieldValue("fromDate", dayjs(startDate));
            setFieldValue("toDate", dayjs(endDate));
          },
          minDate: dayjs().add(1, "day").startOf("day"),
        }}
      />
    </View>
  );
}
