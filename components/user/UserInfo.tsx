import React from "react";
import CurrentUserInfo from "./CurrentUserInfo";
import NormalUserInfo from "./NormalUserInfo";

interface Props {
  isMe?: boolean;
}

const UserInfo = ({ isMe }: Props) => {
  return isMe ? <CurrentUserInfo /> : <NormalUserInfo />;
};

export default UserInfo;
