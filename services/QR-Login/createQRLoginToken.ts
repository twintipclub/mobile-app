import { api } from "../api";

export interface CreateQRLoginToken {
  childId: string;
}
export interface QRCreateTokenResponse {
  data: {
    token: string;
  };
}
export const createQRLoginToken = async ({ childId }: CreateQRLoginToken) => {
  const response = await api<QRCreateTokenResponse>(`/login-tokens/generate`, {
    method: "POST",
    body: JSON.stringify({ data: { athlete: childId } }),
  });
  console.log("createQRLoginTokenResponse", response);
  return response;
};
