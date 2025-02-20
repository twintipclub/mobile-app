import { useEffect, useState } from "react";
import { useFormikContext } from "formik";
import Switch from "@/components/common/Switch";
import { FormValues } from "./FormTypes";

export default function IsRangeSwitch() {
  const { values, setFieldValue } = useFormikContext<FormValues>();
  const [isRange, setIsRange] = useState(values.isRange);

  useEffect(() => {
    setFieldValue("isRange", isRange);
  }, [isRange, setFieldValue]);

  const handleToggle = () => {
    setIsRange((prev) => !prev);
  };

  return (
    <Switch value={isRange} onValueChange={handleToggle} label="By Range" />
  );
}
