import { GalleryResponse } from "@/services/user/gallery/GalleryResponse";

export const mapGalleryResponseToGallery = (
  galleryResponse: GalleryResponse,
) => {
  try {
    const mappedData = galleryResponse.data.map((item) => ({
      id: item.id,
      url: {
        original: item.attributes.fullsize_url,
        thumbnail: item.attributes.thumb_url,
      },
    }));
    return mappedData;
  } catch (error) {
    console.log("data access error", error);
    const mappedData = [
      {
        id: -1,
        url: {
          original: "",
          thumbnail: "",
        },
      },
    ];
    return mappedData;
  }
};
