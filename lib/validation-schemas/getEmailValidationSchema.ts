import * as Yup from "yup";

// Define a regex pattern for email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const getEmailValidationSchema = () =>
  Yup.string().trim().matches(emailRegex, "Format");
