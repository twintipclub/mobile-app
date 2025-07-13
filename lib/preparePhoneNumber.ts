import { lebanonPhoneCode } from "@/constants/constants";

export const preparePhoneNumber = (phone: string) => {
  return phone.startsWith(lebanonPhoneCode)
    ? phone
    : `${lebanonPhoneCode}${phone}`;
};
