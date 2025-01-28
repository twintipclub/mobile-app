import { api } from "../api";

interface Child {
  gender: string;
  firstname: string;
  lastname: string;
  spokenLanguages: string;
  school: string;
}

interface ChildResponse {
  data: {
    type: string;
    id: number;
    attributes: {
      gender: string;
      firstname: string;
      lastname: string;
      spokenLanguages: string;
      school: string;
    };
    relationships: {
      parents: Parent[];
    };
  };
}

interface Parent {
  type: string;
  id: number;
  attributes: {
    firstname: string;
    lastname: string;
    email: string;
    phoneNumber: string;
    nationality: null;
    district: null;
    city: null;
    address: string;
  };
}

export const createChild = async ({
  parentId,
  child,
}: {
  parentId: number;
  child: Child;
}) => {
  const response = await api<ChildResponse>(`/profiles/${parentId}/athletes`, {
    method: "POST",
    body: JSON.stringify({ data: { attributes: child } }),
  });

  return response;
};
