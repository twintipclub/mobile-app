interface MediaItem {
  type: string;
  id: number;
  attributes: {
    fullsize_url: string;
    thumb_url: string;
  };
}

export interface GalleryResponse {
  data: MediaItem[];
}
