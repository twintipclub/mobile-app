export interface NotificationResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      type: string;
      text: string;
    };
    relationships: any[];
  }[];
}
