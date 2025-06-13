interface Avatar {
  type: string;
  id: number;
  attributes: AvatarURLs;
}

interface AvatarURLs {
  thumb: string;
  avatar: string;
}
