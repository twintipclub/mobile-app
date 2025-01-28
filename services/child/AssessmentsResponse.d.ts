export interface AssessmentsResponse {
  data: {
    type: string;
    id: number | string;
    attributes: {
      questions: Question[];
    };
  };
}

export interface Question {
  id: number | string;
  question: string;
  answers: string[];
}
