import { api } from "../api";

export const updateAssessment = async ({
  submittedAnswers,
  id,
}: {
  submittedAnswers: { id: number | string; answer: string | null }[];
  id: string;
}) => {
  const response = await api(`/athletes/${id}/assessment`, {
    method: "PUT",
    body: JSON.stringify({ data: submittedAnswers }),
  });
  return response;
};
