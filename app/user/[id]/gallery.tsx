import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useQueryClient } from "@tanstack/react-query";
// import { launchImageLibrary } from "react-native-image-picker";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHeader } from "@/components/gallery/GalleryHeader";
import { GalleryProps } from "@/components/gallery/types";
import { UploadGalleryImage } from "@/services/user/gallery/UploadGalleryImage";
import { getGallery } from "@/services/user/gallery/getGallery";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useImagePicker } from "@/hooks/useImagePicker";
import { useUser } from "@/store/user-context";

const Gallery: React.FC<GalleryProps> = ({ onImageSelect }) => {
  const [bannerImage, setBannerImage] = useState<string>("");
  const queryClient = useQueryClient();

  const { user } = useUser();
  const { pickImage } = useImagePicker();

  const { mutate } = useApiMutation({
    mutationKey: ["upload-gallery-image"],
    mutationFn: UploadGalleryImage,
  });
  const { data, isLoading } = useApiQuery(
    ["gallery"],
    getGallery(user?.id as number),
  );

  console.log(data);

  useEffect(() => {
    if (!isLoading && data) {
      setBannerImage(data.at(0)?.url.original || "");
    }
  }, [data, isLoading]);

  const handleAddImage = async (): Promise<void> => {
    const newImage = await pickImage();
    if (!newImage) return console.error("Failed to pick an image");

    if (newImage) {
      try {
        mutate(
          { file: newImage, childId: user?.id as number },
          {
            onSuccess: () => {
              console.log("test success");
              queryClient.invalidateQueries({ queryKey: ["gallery"] });
            },
            onError: (error) => {
              console.error(
                "Error adding image on gallery page react :",
                error.message,
              );
            },
          },
        );
      } catch (error) {
        console.error("Error adding image:", (error as Error).message);
        alert((error as Error).message);
      }
    }
  };

  const handleImagePress = (selectedImage: ImageURLs): void => {
    if (!selectedImage) {
      console.error("Invalid image selected");
      return;
    }
    setBannerImage(selectedImage.original);
    onImageSelect?.(selectedImage);
  };

  return (
    <View className="flex-1">
      <GalleryHeader
        backgroundImage={bannerImage as string}
        onAddPress={handleAddImage}
      />
      <GalleryGrid images={data} onImagePress={handleImagePress} />
    </View>
  );
};
export default Gallery;
