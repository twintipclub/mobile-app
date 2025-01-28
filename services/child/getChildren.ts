import { mapChildResponseToChild } from "@/lib/mappers/child/mapChildResponseToChild";
import { GetChildrenResponse } from "./GetChildrenResponse";
import { api } from "@/services/api";

export const getChildren = (id: number) => async () => {
  const response = await api<GetChildrenResponse>(`/profiles/${id}/athletes`, {
    method: "GET",
  });

  return mapChildResponseToChild(response);
};
