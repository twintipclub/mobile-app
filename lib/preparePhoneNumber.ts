import { lebanonPhoneCode } from "@/constants/constants";

export const preparePhoneNumber = (phone: string) => {
  // FIXME: this for test only
  if (phone.startsWith("+")) {
    return phone;
  }

  return phone.startsWith(lebanonPhoneCode)
    ? phone
    : `${lebanonPhoneCode}${phone}`;
};
