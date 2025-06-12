export type LoginAsTeacherResponse = {
  data: {
    type: "user";
    id: number;
    attributes: {
      phoneNumber: string;
      email: string;
      email_verified_at: string | null;
      phone_verified_at: string | null;
      settings: {
        otp: {
          sms: boolean;
          email: boolean;
        };
        reminders: {
          sms: boolean;
          email: boolean;
          push: boolean;
        };
        promotion: {
          sms: boolean;
          email: boolean;
          push: boolean;
        };
      };
    };
    relationships: {
      profile: {
        type: "profile";
        id: number;
        attributes: {
          firstname: string;
          lastname: string;
          email: string;
          phoneNumber: string;
          spokenLanguages: string[];
          nationality: string | null;
          district: string | null;
          city: string | null;
          address: string;
          statistics: {
            currentLevel: string;
            sessionsAttended: number;
            avgSessionDuration: string;
          };
          roles: string[];
        };
        relationships: {
          avatar: null;
        };
      };
      token: {
        type: "token";
        id: number | null;
        attributes: {
          token: string;
        };
      };
    };
  };
};
