import { convertHoursTo12 } from "@/lib/convertHoursTo12";
import { BookableAPIResponse } from "@/services/booking/BookableSlots";
import { SearchSlotApiResponse } from "@/services/booking/BookableSlotsBySearch";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export type BookableSlots = {
  id: string | number;
  title: string;
  timing: string;
  price: number;
  instructorName: string;
  instructorLanguages: string[];
  slope: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  instructorAVGRate?: number | string;
  instructorImage?: string;
  type?: string;
  numberOfSpots?: string | number;
  level?: string;
  locations?: string[];
  locationsId?: string[] | number[];
  coachId?: string | number;
  schedule: null | string | any;
};
export const mapBookableSearchSlotsResponseToBookableSlots = (
  bookableSlotsResponse: SearchSlotApiResponse,
): BookableSlots[] => {
  try {
    const mappedData = bookableSlotsResponse.data.map((slot) => ({
      id: slot.id,
      title: slot.attributes.label,
      startTime: slot.attributes.startTime,
      endTime: slot.attributes.endTime,
      timing: (convertHoursTo12(slot.attributes.startTime) +
        " to " +
        convertHoursTo12(slot.attributes.endTime)) as string,
      price: slot.attributes.price / 100,
      date: slot.attributes.date,
      instructorName: slot.relationships.coach.attributes.name ?? "",
      instructorAVGRate: slot.relationships.coach.attributes.averageRating,
      instructorImage:
        slot.relationships.coach.relationships.avatar || undefined,
      instructorLanguages:
        slot.relationships.coach.attributes.spokenLanguages || [],
      slope: slot.relationships.locations[0]?.attributes.name ?? "",
      type: slot.attributes.type,
      numberOfSpots: slot.attributes.availableSpots,
      level: slot.relationships.sportLevel.attributes.name,
      locations:
        slot.relationships.locations?.map(
          (location) => location.attributes.name,
        ) || [],
      locationsId:
        slot.relationships.locations?.map((location) => location.id) || [],
      coachId: slot.relationships.coach.id,
      schedule: slot.relationships.schedule || null,
    }));
    return mappedData;
  } catch (error) {
    console.error("Error mapping bookable slots:", error);
    return [];
  }
};
