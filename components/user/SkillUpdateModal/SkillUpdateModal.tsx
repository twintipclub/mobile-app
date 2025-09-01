import React, { RefObject, useEffect } from "react";
import { ScrollView } from "react-native";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import { useQueryClient } from "@tanstack/react-query";
import { ImagePickerAsset } from "expo-image-picker";
import { Formik } from "formik";
import Toast from "react-native-root-toast";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import Button from "@/components/ui/Button";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import MediaUpload from "@/components/user/SkillUpdateModal/MediaUpload";
import SheetHeader from "@/components/user/SkillUpdateModal/SheetHeader";
import SkillUpdate from "@/components/user/SkillUpdateModal/SkillUpdate";
import { UploadGallery } from "@/services/user/gallery/UploadGallery";
import { getLevelsSkills } from "@/services/user/level/getLevelsSkills";
import { updateSkill } from "@/services/user/level/updateSkill";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";

interface SkillValues {
  idValue: number;
  skillValue: number;
}
interface GalleryValues {
  files: ImagePickerAsset[];
}

interface initialValuesUpdate {
  listSkills: SkillValues[];
  listMedia: GalleryValues;
}
interface SkillUpdateModalProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  onConfirm: () => void;
  studentId: number | string;
}

const SkillUpdateModal: React.FC<SkillUpdateModalProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  onConfirm,
  studentId,
}) => {
  const { user } = useUser();
  const queryClient = useQueryClient();
  const [currentLevelIndex, setCurrentLevelIndex] = React.useState<number>(0);

  const { data, isLoading, isError } = useApiQuery(
    ["levels-skills", studentId.toString()],
    getLevelsSkills(Number(studentId)), // FIXME: Replace 1 with the actual user id
  );
  const { mutate } = useApiMutation({
    mutationKey: ["update-skill"],
    mutationFn: updateSkill,
  });

  const MediaMutate = useApiMutation({
    mutationKey: ["upload-gallery-image-skills"],
    mutationFn: UploadGallery,
  });

  if (isLoading) return <Loading />;
  if (isError) return <Error />;
  // if (!data || data.length === 0) return <NoData text="No Skills Found!" />;

  const handleSubmit = async (values: initialValuesUpdate) => {
    const originalSkills = data?.[currentLevelIndex]?.skills ?? [];
    const changedSkills = values.listSkills.filter(
      (newSkill, index) =>
        originalSkills[index]?.progress !== newSkill.skillValue,
    );
    await Promise.all(
      changedSkills.map((skill) => {
        mutate(
          {
            newProgressPercentage: skill.skillValue.toString(),
            skillId: skill.idValue.toString(),
          },
          {
            onSuccess: () => {
              console.log("Skill updated Successfully.");
              Toast.show("Skill updated Successfully", {
                duration: Toast.durations.LONG,
                position: Toast.positions.BOTTOM,
                backgroundColor: "green",
                textColor: "white",
              });
              queryClient.invalidateQueries({
                queryKey: ["levels-skills", studentId.toString()],
              });
            },
            onError: () => {
              console.log("Some thing went wrong when Skill updating.");
              Toast.show(
                "Some thing went wrong while updating skill, please try again later",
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
      }),
    );

    // MediaMutate.mutate(
    //   {
    //     files: values.listMedia.files,
    //     childId: user?.id as number,
    //   },
    //   {
    //     onSuccess: () => {
    //       queryClient.invalidateQueries({ queryKey: ["gallery"] });
    //     },
    //     onError: (error) => {
    //       console.error(
    //         "Error adding image on gallery page react from update skill:",
    //         error.message,
    //       );
    //       Toast.show(
    //         "Some thing went wrong while uploading image to gallery, please try again later",
    //         {
    //           duration: Toast.durations.LONG,
    //           position: Toast.positions.BOTTOM,
    //           backgroundColor: "red",
    //           textColor: "white",
    //         },
    //       );
    //     },
    //   },
    // );

    if (values.listMedia.files.length > 0) {
      MediaMutate.mutate(
        {
          files: values.listMedia.files,
          childId: user?.id as number,
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["gallery"] });
            onConfirm(); // call confirm after success
          },
          onError: (error) => {
            Toast.show(
              "Something went wrong while uploading image to gallery, please try again later",
              {
                duration: Toast.durations.LONG,
                position: Toast.positions.BOTTOM,
                backgroundColor: "red",
                textColor: "white",
              },
            );
            onConfirm(); // still continue even on error
          },
        },
      );
    }
    onConfirm();
  };

  const initialValues: initialValuesUpdate = {
    listSkills:
      data &&
      data[currentLevelIndex] &&
      data[currentLevelIndex].skills
        ? data[currentLevelIndex].skills.map((skill) => ({
            idValue: skill.id,
            skillValue: skill.progress,
          }))
        : [],
    listMedia: { files: [] },
  };

  const handleCurrentLevelIndexChange = (level: number) => {
    setCurrentLevelIndex(level);
  };

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["95%"]}
    >
      <ScrollView>
        <SheetHeader
          currentLevel={currentLevelIndex}
          handleCurrentLevelIndexChange={handleCurrentLevelIndexChange}
          studentId={studentId}
        />
        {/* Formik to handle skills */}
        <Formik
          initialValues={initialValues}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, handleSubmit, setFieldTouched }) => (
            <>
              {data &&
                data[currentLevelIndex] &&
                data[currentLevelIndex].skills &&
                data[currentLevelIndex].skills.map((skill, index) => (
                  <SkillUpdate
                    key={skill.id}
                    title={skill.name}
                    initialValue={skill.progress}
                    onChangePercentage={(newPercentage) => {
                      setFieldValue(
                        `listSkills[${index}].skillValue`,
                        newPercentage,
                      );
                      setFieldTouched(`listSkills[${index}]`, true);
                    }}
                  />
                ))}
              <Divider size={32} />
              <MediaUpload
                onMediaUploadChange={(newFiles: ImagePickerAsset[]) => {
                  setFieldValue("listMedia.files", newFiles);
                }}
              />
              <Button
                containerClassName="bg-primary-500 mt-auto my-[40px]"
                textColor="#fff"
                onPress={handleSubmit}
              >
                Confirm
              </Button>
            </>
          )}
        </Formik>
      </ScrollView>
    </ActionSheet>
  );
};

export default SkillUpdateModal;
