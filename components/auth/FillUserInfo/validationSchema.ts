import { getEmailValidationSchema } from "@/lib/validation-schemas/getEmailValidationSchema";
import { getPhoneValidationSchema } from "@/lib/validation-schemas/getPhoneNumberValidationSchema";
import * as Yup from "yup";

export const getValidationSchema = (userRoles: UserRole[]) =>
  Yup.object().shape({
    firstName: Yup.string().trim().required("Required"),
    lastName: Yup.string().trim().required("Required"),
    phone: getPhoneValidationSchema().required("Required"),
    email: getEmailValidationSchema().required("Required"),
    homeDistrict: Yup.string().trim().min(3, "Too Short").optional(),
    homeCity: Yup.string().trim().min(3, "Too Short").optional(),
    homeAddress: Yup.string().trim().min(3, "Too Short").optional(),
    ...(userRoles.includes("coach")
      ? {
          gender: Yup.string().trim().required("Required"),
          spokenLangs: Yup.string().trim().required("Required"),
          emergencyName: Yup.string().trim().required("Required"),
          emergencyCountryCode: Yup.string().trim().required("Required"),
          emergencyPhone: getPhoneValidationSchema().required("Required"),
          seasonalNotApplicable: Yup.boolean().optional(),
          seasonalDistrict: Yup.string()
            .trim()
            .min(3, "Too Short")
            .when("seasonalNotApplicable", {
              is: true,
              then: (schema) => schema.optional(),
              otherwise: (schema) => schema.required("Required"),
            }),
          seasonalCity: Yup.string()
            .trim()
            .min(3, "Too Short")
            .when("seasonalNotApplicable", {
              is: true,
              then: (schema) => schema.optional(),
              otherwise: (schema) => schema.required("Required"),
            }),
          seasonalAddress: Yup.string()
            .trim()
            .min(3, "Too Short")
            .when("seasonalNotApplicable", {
              is: true,
              then: (schema) => schema.optional(),
              otherwise: (schema) => schema.required("Required"),
            }),
          bankName: Yup.string().trim().min(3, "Too Short"),
          iban: Yup.string()
            .trim()
            .matches(/^[0-9]/, "Format")
            .min(3, "Too Short"),
          bankAccountNumber: Yup.string()
            .trim()
            .matches(/^[0-9]/, "Format")
            .min(3, "Too Short"),
        }
      : {}),
    ...(userRoles.includes("user")
      ? { nationality: Yup.string().trim().required("Required") }
      : {}),
  });
