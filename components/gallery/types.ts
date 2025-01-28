export type ImageItem = {
  id: number;
  url: ImageURLs;
};

export interface GalleryProps {
  initialImages?: ImageItem[];
  onImageSelect?: (selectedImage: ImageURLs) => void;
}
