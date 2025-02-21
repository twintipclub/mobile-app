import { Avatar } from "./Avatar";

export interface VerifyOTPResponse {
  data: {
    type: "user" | "athlete" | "coach"; // TODO: add user type
    id: number;
    attributes: {
      phoneNumber?: string;
      email?: string;
    };
    relationships: {
      profile: {
        type: string;
        id: number;
        attributes: {
          firstname: string | null;
          lastname: string | null;
          email: string | null;
          phoneNumber: string | null;
          nationality: string | null;
          district: string | null;
          city: string | null;
          address: string | null;
          statistics: {
            currentLevel: number;
            sessionsAttended: number;
            avgSessionDuration: string;
          };
        };
        relationships: {
          avatar: Avatar | null;
        };
      };
      token: {
        type: string;
        id: string | null;
        attributes: {
          token: string;
        };
      };
    };
  };
}
