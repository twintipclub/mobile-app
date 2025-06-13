export interface BookableAPIResponse {
  data: Slot[];
}

interface Slot {
  type: string;
  id: number;
  attributes: {
    label: string;
    type: string;
    date: string;
    startTime: string;
    endTime: string;
    price: number;
    maxParticipants: number;
    availableSpots: number;
  };
  relationships: {
    locations: any[]; // You might want to define a proper type for locations if needed
    coach: {
      type: string;
      id: number;
      attributes: {
        name: string;
        averageRating: number;
        spokenLanguages: string[];
        sessionsGiven: number;
      };
      relationships: {
        avatar: Avatar | null;
        jobPosition: {
          type: string;
          id: number;
          attributes: {
            approvedAt: string;
            position: string;
          };
          relationships: any[]; // Empty array in the example
        };
      };
    };
    sportLevel: {
      type: string;
      id: number;
      attributes: {
        name: string;
      };
    };
    schedule: null | string;
  };
}
