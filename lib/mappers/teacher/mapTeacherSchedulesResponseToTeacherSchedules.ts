import { convertTimeToAMOrPM } from "@/lib/convertTimeToAMOrPM";
import { Session } from "@/components/booking/teacher/Sessions/SessionCard";
import { TeacherSchedulesResponse } from "@/services/teacher/TeacherSchedulesResponse";

export const mapTeacherSchedulesResponseToTeacherSchedules = (
  TeacherSchedulesResponse: TeacherSchedulesResponse,
): Session[] => {
  try {
    const mappedData = TeacherSchedulesResponse.data.map((schedule) => {
      return {
        id: String(schedule.id),
        type: "Teaching",
        fromHour: convertTimeToAMOrPM(
          schedule.relationships.slot.attributes.startTime ?? "",
        ),
        toHour: convertTimeToAMOrPM(
          schedule.relationships.slot.attributes.endTime ?? "",
        ),
        meetingPoint: schedule.relationships.location.attributes.name ?? "",
        studentsNum: schedule.relationships.athletes.length ?? 0,
        classType: schedule.relationships.slot.attributes.label ?? "",
        date: schedule.relationships.slot.attributes.date ?? "",
      };
    });
    return mappedData;
  } catch (error) {
    console.log("Error in data Mapping", error);
    return [];
  }
};
