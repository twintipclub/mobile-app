interface MediaItem {
  type: string;
  id: number;
  attributes: {
    thumb: string;
    fullsize: string;
  };
}

export interface GalleryResponse {
  data: MediaItem[];
}
