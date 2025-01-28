export interface NotificationsSettings {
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
}
