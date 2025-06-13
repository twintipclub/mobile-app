export interface UploadCertificateResponse {
  data: CertificationData;
}

interface CertificationData {
  type: "certification";
  id: number;
  attributes: CertificationAttributes;
  relationships: CertificationRelationships;
}

interface CertificationAttributes {
  name: string;
  issuer: string;
  issuedAt: string; // Consider using Date if you plan to parse this string into a Date object
}

interface CertificationRelationships {
  document: DocumentData;
}

interface DocumentData {
  type: "document";
  id: number;
  attributes: DocumentAttributes;
}

interface DocumentAttributes {
  document_url: string;
}
