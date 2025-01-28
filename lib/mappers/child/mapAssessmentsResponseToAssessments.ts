import { AssessmentsResponse } from "@/services/child/AssessmentsResponse";

export interface Questions {
  question: string;
  answers: string[];
}

export const mapAsseignmentsResponseToAssignments = (
  assessmentsResponse: AssessmentsResponse,
): Questions[] => {
  try {
    const mappedData = assessmentsResponse.data.attributes.questions.map(
      (item) => {
        return {
          question: item.question,
          answers: item.answers,
        };
      },
    );
    return mappedData;
  } catch (error) {
    console.error("Error mapping assessments response to assignments:", error);
    return [
      {
        question: "Access Error",
        answers: [""],
      },
    ];
  }
};
