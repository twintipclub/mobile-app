// import { NotificationsSettings } from "../notifications/settings/NotificationsSettings";
// import { Avatar } from "@/services/@types/Avatar";

// export interface ProfileResponse {
//   data: {
//     type: string;
//     id: number;
//     attributes: {
//       firstname: string;
//       lastname: string;
//       email: string;
//       phoneNumber: string;
//       nationality: string;
//       district: string;
//       city: string;
//       address: string;
//       spokenLanguages?: string[] | string;
//       statistics: {
//         currentLevel: number | string;
//         sessionsAttended: number;
//         avgSessionDuration: string;
//       };
//       roles: any[];
//     };
//     relationships: {
//       avatar?: Avatar;
//       user: {
//         type: UserRole;
//         id: number;
//         attributes: {
//           phoneNumber: string;
//           email: string;
//           settings: NotificationsSettings;
//         };
//         relationships: {
//           profile: [];
//         };
//       };
//     };
//   };
// }

export interface loginWithQRCodeResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      phoneNumber: string | null;
      email: string | null;
      email_verified_at: string | null;
      phone_verified_at: string | null;
      settings: any | null; // Replace 'any' with a more specific type if you know the shape of settings
    };
    relationships: {
      profile: {
        type: string;
        id: number;
        attributes: {
          firstname: string;
          lastname: string;
          email: string | null;
          phoneNumber: string | null;
          spokenLanguages: string;
          nationality: string | null;
          district: string | null;
          city: string | null;
          address: string | null;
          statistics: {
            currentLevel: number;
            sessionsAttended: number;
            avgSessionDuration: string;
          };
          roles: any[]; // Replace 'any' with a more specific role type if available
        };
        relationships: {
          avatar: Avatar | null; // Replace 'any' with an avatar type if available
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
