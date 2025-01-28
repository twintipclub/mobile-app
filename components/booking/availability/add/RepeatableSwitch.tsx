import { useEffect, useState } from "react";
import { useFormikContext } from "formik";
import Switch from "@/components/common/Switch";
import { FormValues } from "./FormTypes";

export default function RepeatableSwitch() {
  const { values, setFieldValue } = useFormikContext<FormValues>();
  const [repeatable, setRepeatable] = useState(values.repeatable);

  useEffect(() => {
    setFieldValue("repeatable", repeatable);
  }, [repeatable, setFieldValue]);

  const handleToggle = () => {
    setRepeatable((prev) => !prev);
  };

  return (
    <Switch
      value={repeatable}
      onValueChange={handleToggle}
      label="Repeat sessions"
    />
  );
}
