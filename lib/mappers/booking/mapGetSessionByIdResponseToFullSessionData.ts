import { GetSessionByIdResponse } from "@/services/booking/GetSessionByIdResponse";

export const mapGetSessionByIdResponseToFullSessionData = (
  sessionResponse: GetSessionByIdResponse,
) => {
  try {
    const { data } = sessionResponse;

    if (!data) {
      return null;
    }

    const { id, attributes } = data;
    const { number: scheduleNumber } = attributes;
    const { athletes, booking, slot, location } = data.relationships;

    return {
      id,
      slotId:slot.id,
      date: slot?.attributes?.date,
      startTime: slot?.attributes?.startTime,
      endTime: slot?.attributes?.endTime,
      locationId: location?.id,
      location: location?.attributes?.name,
      numberOfStudents: athletes?.length || 0,
      note: booking?.attributes?.notes,
      type: slot?.attributes?.type,
      classType: slot?.attributes?.label,
      scheduleNumber,
      bookingNumber: booking?.attributes?.number,
      students: athletes?.map((athlete) => ({
        id: athlete.id,
        pivotId: athlete.attributes?.pivot?.id,
        firstName: athlete.attributes?.firstname,
        lastName: athlete.attributes?.lastname,
        currentLevel: athlete.attributes?.statistics?.currentLevel,
        avatar: athlete.relationships?.avatar,
        isAttended: !!athlete.attributes?.pivot?.attendedAt || false,
      })),
      coach: {
        id: data.relationships.slot.relationships?.coach?.id || "",
        name:
          data.relationships.slot.relationships?.coach?.attributes.name || "",
        languages:
          data.relationships.slot.relationships?.coach?.attributes
            .spokenLanguages || [],
        avatar:
          data.relationships.slot.relationships?.coach?.relationships.avatar ||
          null,
      },
    };
  } catch (error) {
    console.log("data access error", error);
    return null;
  }
};
