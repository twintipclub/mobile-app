import * as Yup from "yup";

export const getPhoneValidationSchema = () =>
  Yup.string()
    .trim()
    .matches(/^\+?[0-9]{7,12}$/, "Format");
