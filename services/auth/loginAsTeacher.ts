import { LoginAsTeacherResponse } from "./LoginAsTeacherResponse";

export const loginAsTeacher = async (): Promise<LoginAsTeacherResponse> => {
  try {
    const res = await fetch(
      "https://twintip.webcom-sites.ch/api/login-as-coach",
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    const response: LoginAsTeacherResponse = await res.json();
    console.log("Response from API login AsTeacher", response.data);
    return response;
  } catch (error) {
    console.error("Error while Login as Coach:", error);
    throw error;
  }
};
