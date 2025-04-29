export type UploadAssessmentVideoResponse = {
  data: Video[];
};

export type Video = {
  type: string;
  id: number;
  attributes: VideoAttributes;
};

export type VideoAttributes = {
  thumb_url: string;
  video_url: string;
};
