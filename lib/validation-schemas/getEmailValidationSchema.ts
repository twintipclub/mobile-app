import * as Yup from "yup";

export const getEmailValidationSchema = () =>
  Yup.string().trim().email("Format");
