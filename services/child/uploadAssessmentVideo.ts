import { ImagePickerSuccessResult } from "expo-image-picker";
import { UploadAssessmentVideoResponse } from "./UploadAssessmentVideoResponse";
import { api } from "@/services/api";

interface UploadAssessmentVideoType {
  video: ImagePickerSuccessResult | null;
  childId: number | string;
}
export const uploadAssessmentVideo = async ({
  video,
  childId,
}: UploadAssessmentVideoType): Promise<UploadAssessmentVideoResponse> => {
  const formData = new FormData();
  formData.append("files[]", {
    uri: video?.assets[0].uri,
    type: video?.assets[0].mimeType,
    name: video?.assets[0].fileName,
  } as any);

  const response = await api<UploadAssessmentVideoResponse>(
    `/athletes/${childId}/assessment-video`,
    {
      method: "POST",
      body: formData,
    },
  );
  return response;
};
