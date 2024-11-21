import { getEmailValidationSchema } from "@/lib/getEmailValidationSchema";
import { getPhoneValidationSchema } from "@/lib/getPhoneNumberValidationSchema";
import * as Yup from "yup";
import { UserRoleProp } from "@/store/user-context";

export const getValidationSchema = (userRole: UserRoleProp) =>
  userRole === "parent"
    ? Yup.object().shape({
        firstName: Yup.string().trim().required("Required"),
        lastName: Yup.string().trim().required("Required"),
        nationality: Yup.string().trim().required("Required"),
        phone: getPhoneValidationSchema().required("Required"),
        email: getEmailValidationSchema().required("Required"),
        district: Yup.string().trim().min(3, "Too Short").optional(),
        city: Yup.string().trim().min(3, "Too Short").optional(),
        homeAddress: Yup.string().trim().min(3, "Too Short").optional(),
      })
    : Yup.object().shape({
        firstName: Yup.string().trim().required("Required"),
        lastName: Yup.string().trim().required("Required"),
        gender: Yup.string().trim().required("Required"),
        spokenLangs: Yup.string().trim().required("Required"),
        phone: getPhoneValidationSchema().required("Required"),
        email: getEmailValidationSchema().required("Required"),
        emergencyName: Yup.string().trim().required("Required"),
        emergencyCountryCode: Yup.string().trim().required("Required"),
        emergencyPhone: getPhoneValidationSchema().required("Required"),
        homeDistrict: Yup.string().trim().min(3, "Too Short"),
        homeCity: Yup.string().trim().min(3, "Too Short"),
        homeAddress: Yup.string().trim().min(3, "Too Short"),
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
      });
