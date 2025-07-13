import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-root-toast";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHeader } from "@/components/gallery/GalleryHeader";
import { GalleryProps } from "@/components/gallery/types";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { UploadGallery } from "@/services/user/gallery/UploadGallery";
import { getGallery } from "@/services/user/gallery/getGallery";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useMediaPicker } from "@/hooks/useMediaPicker";

const Gallery: React.FC<GalleryProps> = ({ onImageSelect }) => {
  const [bannerImage, setBannerImage] = useState<string>("");
  const queryClient = useQueryClient();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { pickMultipleMedia } = useMediaPicker();
  console.log("idddddddddddddddddddgggg", id);

  const { mutate } = useApiMutation({
    mutationKey: ["upload-gallery-image"],
    mutationFn: UploadGallery,
  });
  const { data, isLoading, isError } = useApiQuery(
    ["gallery"],
    getGallery(Number(id)),
  );

  console.log(data);

  useEffect(() => {
    if (!isLoading && data) {
      setBannerImage(data.at(0)?.url.original || "");
    }
  }, [data, isLoading]);

  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  //

  const handleAddImage = async (): Promise<void> => {
    const newImage = await pickMultipleMedia();
    if (!newImage) return console.error("Failed to pick an image");

    if (newImage.length > 0) {
      try {
        mutate(
          { files: newImage, childId: Number(id) },
          {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: ["gallery"] });
            },
            onError: (error) => {
              console.error(
                "Error adding image on gallery page react :",
                error.message,
              );
              Toast.show(
                "Something went wrong while adding an image from the gallery. Please try again later.",
                {
                  duration: Toast.durations.LONG,
                  position: Toast.positions.BOTTOM,
                  backgroundColor: "red",
                  textColor: "white",
                },
              );
            },
          },
        );
      } catch (error) {
        console.error(" :", (error as Error).message);
        alert((error as Error).message);
      }
    }
  };

  const handleImagePress = (selectedImage: GalleryURLs): void => {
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
      {data && data.length === 0 && <NoData text="No gallery found" />}
      <GalleryGrid images={data} onImagePress={handleImagePress} />
    </View>
  );
};
export default Gallery;
