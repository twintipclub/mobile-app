import { api } from "@/services/api";

export const deleteUserAccount = async () => {
  const response = await api("/user/delete", {
    method: "DELETE",
  });
  console.log(response);
  return response;
};
