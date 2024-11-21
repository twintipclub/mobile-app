export type ImageItem = string;

export interface GalleryProps {
  initialImages?: ImageItem[];
  onImageSelect?: (selectedImage: ImageItem) => void;
}
