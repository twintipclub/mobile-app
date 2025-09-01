import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";

export const getAvatarImage = (avatar: AvatarURLs | null | undefined) =>
  avatar && (avatar?.thumb || avatar?.avatar)
    ? {
        uri: avatar?.thumb ?? avatar?.avatar,
      }
    : AvatarPlaceholder;
