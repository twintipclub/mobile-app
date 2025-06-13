import { DocumentPickerAsset } from "expo-document-picker";
import { UploadCertificateResponse } from "./UploadCertificateResponse";
import { api } from "@/services/api";

interface UploadCertificateType {
  coachId: string;
  file: DocumentPickerAsset | null;
  name: string;
  issuer: string;
  issued_at: string;
}
export const uploadCertificate = async ({
  coachId,
  file,
  name,
  issuer,
  issued_at,
}: UploadCertificateType) => {
  try {
    const formData = new FormData();
    if (file?.uri) {
      formData.append("file", file.uri);
    } else {
      throw new Error("File is missing or invalid");
    }
    formData.append("file", {
      uri: file.uri,
      type: file.mimeType,
      name: file.name,
    } as any);

    formData.append("name", name);
    formData.append("issuer", issuer);
    formData.append("issued_at", issued_at);

    // send the form data to your backend API
    const response = await api<UploadCertificateResponse>(
      `/job-positions/${coachId}/certifications?`,
      // `/job-positions/2/certifications?`,
      {
        method: "POST",
        body: formData,
      },
    );
    console.log("uploaded successfully from api");
    return response;
  } catch (error) {
    console.error("Error while uploading certificate :", error);
  }
};
