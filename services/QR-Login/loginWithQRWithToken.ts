import { mapProfileResponseToUserProfile } from "@/lib/mappers/profile/mapProfileResponseToUserProfile";
import { loginWithQRCodeResponse, ProfileResponse } from "../profile/ProfileResponse";

export interface QRLoginWithToken {
  token: string;
}

export const loginWithQRWithToken = async ({ token }: QRLoginWithToken) => {
  console.log("QR token being used for login:", token);
  try {
    console.log("token", token);

    const response = await fetch(
      `https://twintip.webcom-sites.ch/api/v1/login-tokens/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ data: { token } }),
      },
    );

    if (!response.ok) {
      throw new Error(`Login failed: ${response.status}`);
    }

    const data: loginWithQRCodeResponse = await response.json();
    console.log("response from login with QR", data.data.relationships.token.attributes.token);

    return mapProfileResponseToUserProfile(data);
  } catch (error) {
    console.error("Error in loginWithQRWithToken:", error);
    throw error;
  }
};
