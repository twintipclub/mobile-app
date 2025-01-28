import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";

export const getAvatarImage = (avatar: ImageURLs | null | undefined) =>
  avatar && (avatar.thumbnail || avatar.original)
    ? {
        uri: avatar.thumbnail ?? avatar.original,
      }
    : AvatarPlaceholder;
