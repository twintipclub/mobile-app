export type TeacherProfileResponse = {
  data: Coach;
};

export type Coach = {
  type: string;
  id: number;
  attributes: CoachAttributes;
  relationships: CoachRelationships;
};

export type CoachAttributes = {
  name: string;
  averageRating: number;
  spokenLanguages: string[];
  sessionsGiven: number;
};

export type CoachRelationships = {
  jobPosition: JobPosition;
  avatar: TeacherAvatar
};
type TeacherAvatar = {
  type: "avatar";
  id: number;
  attributes: {
    thumb: string;
    avatar: string;
  };
};
export type JobPosition = {
  type: string;
  id: number;
  attributes: JobPositionAttributes;
  relationships: JobPositionRelationships;
};

export type JobPositionAttributes = {
  approvedAt: string; // ISO date string, example: "2025-03-14"
  position: string; // e.g., "ski coach"
};

export type JobPositionRelationships = {
  certifications: Certification; // array is empty here, but it's better to define it.
};

export type Certification = OneCertification[]; // No info provided, you can define this later if needed.

type OneCertification = {
  type: "certification";
  id: number;
  attributes: {
    name: string;
    issuer: string;
    issuedAt: string; // ISO date string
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

