export type TeacherCertificationsResponse = {
  data: Certification[];
};

type Certification = {
  type: "certification";
  id: number;
  attributes: {
    name: string;
    issuer: string;
    issuedAt: string;
    isValidated: boolean;
  };
  relationships: {
    document: {
      type: "document";
      id: number;
      attributes: {
        document_url: string;
      };
    };
  };
};
