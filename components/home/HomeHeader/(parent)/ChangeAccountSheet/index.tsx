import React, { RefObject, useState } from "react";
import { router } from "expo-router";
import { FlatList, Pressable, ScrollView, View } from "react-native";
import { getAvatarImage } from "@/lib/getAvatarImage";
import { BottomSheetModalMethods } from "@gorhom/bottom-sheet/lib/typescript/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-root-toast";
import ArrowPressable from "@/components/common/ArrowPressable";
import Avatar from "@/components/common/Avatar";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import Divider from "@/components/common/Divider";
import SheetHeader from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/SheetHeader";
import LinkItem from "@/components/home/LinkItem";
import Error from "@/components/ui/Error";
import Loading from "@/components/ui/Loading";
import NoData from "@/components/ui/NoData";
import { createQRLoginToken } from "@/services/QR-Login/createQRLoginToken";
import { loginWithQRWithToken } from "@/services/QR-Login/loginWithQRWithToken";
import { getChildren } from "@/services/child/getChildren";
import { getMe } from "@/services/profile/getMe";
import { useApiMutation } from "@/hooks/useApiMutation";
import { useApiQuery } from "@/hooks/useApiQuery";
import { useUser } from "@/store/user-context";
import { CorrectIcon, PlusIcon } from "@/constants/icons";

interface ChangeAccountSheetProps {
  BottomSheetModalRef: RefObject<BottomSheetModalMethods>;
  handleSheetChanges: (index: number) => void;
  handleClose: () => void;
}

export const accountData = [
  {
    profileImage: "https://avatarfiles.alphacoders.com/364/364538.png",
    name: "John Doe",
    level: "9",
  },
  {
    profileImage: "https://avatarfiles.alphacoders.com/364/364538.png",
    name: "Jane Doe",
    level: "7",
  },
  {
    profileImage: "https://avatarfiles.alphacoders.com/364/364538.png",
    name: "Sam Smith",
    level: "5",
  },
];

const ChangeAccountSheet: React.FC<ChangeAccountSheetProps> = ({
  BottomSheetModalRef,
  handleSheetChanges,
  handleClose,
}) => {
  const [childToken, setChildToken] = useState("");
  const { user } = useUser();
  const { data, isLoading, isError } = useApiQuery(["children"], getChildren);

  const accounts = data
    ? user
      ? [user as ParentUser, ...data]
      : data
    : [user as ParentUser];

  const { mutate } = useApiMutation({
    mutationKey: ["createQRLoginToken"],
    mutationFn: createQRLoginToken,
  });

  const meMutate = useApiMutation({
    mutationKey: ["get-me"],
    mutationFn: getMe,
  });

  const loginAsChildMutate = useApiMutation({
    mutationFn: loginWithQRWithToken,
  });
  const { patchUser } = useUser();

  const changeAthleteAccount = (id: number) => {
    if (id) {
      mutate(
        {
          childId: id.toString(),
        },
        {
          onSuccess: (data) => {
            console.log("Login Token created successfully:", data.data.token);
            setChildToken(data.data.token);

            if (data.data.token) {
              loginAsChildMutate.mutate(
                { token: data.data.token },
                {
                  onSuccess: async (data) => {
                    // if (data.token) {
                    console.log(
                      "enter the success of login",
                      data.data.relationships.token.attributes.token,
                    );

                    // const stringifiedUserToken = JSON.stringify(data.token);
                    await AsyncStorage.setItem(
                      "userToken",
                      JSON.stringify(
                        data.data.relationships.token.attributes.token,
                      ),
                    );
                    await AsyncStorage.setItem(
                      "token",
                      JSON.stringify(
                        data.data.relationships.token.attributes.token,
                      ),
                    );
                    // }
                    // patchUser(data);
                    const childId = data.data.relationships.profile.id;
                    await AsyncStorage.setItem("userRole", "athlete");
                    const athleteToken = await AsyncStorage.getItem("token");
                    if (athleteToken) {
                      console.log("enter the get me with token", athleteToken);

                      await AsyncStorage.setItem("token", athleteToken);

                      meMutate.mutate(
                        {},
                        {
                          onSuccess: (data) => {
                            console.log("data after switching to child ", data);

                            patchUser({
                              role: "athlete",
                              token: athleteToken,
                              id: childId,
                              firstName: data.firstName,
                              lastName: data.lastName,
                              avatar: data.avatar,
                            });
                            console.log(" Successfully switched back to user.");
                          },
                          onError: (error) => {
                            Toast.show(
                              "Something went wrong while switching back to user, please try again later",
                              {
                                duration: Toast.durations.LONG,
                                position: Toast.positions.BOTTOM,
                                backgroundColor: "red",
                                textColor: "white",
                              },
                            );
                            console.log(
                              "some thing went wrong in switching to athlete.",
                              error,
                            );
                          },
                        },
                      );
                    } else {
                      console.warn(" No original user token found.");
                    }
                  },
                  onError: (error) => {
                    console.log("token", data.data.token);
                    console.error("Login as child failed:", error);
                    Toast.show(`Login as child failed. ${error}`, {
                      duration: Toast.durations.LONG,
                      position: Toast.positions.BOTTOM,
                      backgroundColor: "red",
                      textColor: "white",
                    });
                  },
                },
              );
            }
          },
          onError: (error) => {
            Toast.show(
              "Something went wrong while creating Login Token, please try again later",
              {
                duration: Toast.durations.LONG,
                position: Toast.positions.BOTTOM,
                backgroundColor: "red",
                textColor: "white",
              },
            );
            console.error("Error creating QR Login Token:", error);
          },
        },
      );
    }
  };

  const renderAccountCard = ({
    item,
  }: {
    item: Partial<ParentUser | ChildUser>;
  }) => (
    <ArrowPressable
      onPress={() => {
        changeAthleteAccount(item.id as number);
        console.log("Child ID:", item.id);
        handleClose();
      }}
      title={`${item.firstName} ${item.lastName}`}
      text={`Level ${item.statistics?.currentLevel}`}
      className="bg-transparent"
      Icon={<Avatar source={getAvatarImage(item.avatar)} size={48} />}
      RightComponent={item.id === user?.id ? <CorrectIcon /> : <View />}
    />
  );

  return (
    <ActionSheet
      BottomSheetModalRef={BottomSheetModalRef}
      handleSheetChanges={handleSheetChanges}
      snapPoints={["46%", "60%", "100%"]}
    >
      <SheetHeader onClose={handleClose} />

      <View className={`mt-4 rounded-2xl bg-[#F5F5F5] p-4 flex-1`}>
        {!isLoading && !isError && data?.length !== 0 && (
          <>
            <FlatList
              data={accounts}
              renderItem={renderAccountCard}
              keyExtractor={(item, index) => index.toString()}
              ItemSeparatorComponent={() => <Divider />}
            />
            <Divider size={12} />
            <Pressable onPress={handleClose}>
              <LinkItem
                icon={<PlusIcon />}
                title={"Add Child Account"}
                onPress={() => {
                  router.push("/child/create-account");
                  handleClose();
                }}
              />
            </Pressable>
          </>
        )}
        {isLoading && <Loading className="flex-initial" />}
        {isError && <Error goBackText="" containerClassName="flex-initial" />}
        {!data ||
          (data?.length === 0 && (
            <NoData
              text="No Children Found"
              goBackText=""
              containerClassName="flex-initial"
            />
          ))}
      </View>
    </ActionSheet>
  );
};

export default ChangeAccountSheet;
