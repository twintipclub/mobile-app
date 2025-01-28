import React from "react";
import CurrentUserInfo from "./CurrentUserInfo";
import NormalUserInfo from "./NormalUserInfo";

interface Props {
  isCurrentUser: boolean;
  userData: Partial<User>;
}

const UserInfo = ({ isCurrentUser, userData }: Props) => {
  return isCurrentUser ? (
    <CurrentUserInfo user={userData} />
  ) : (
    <NormalUserInfo user={userData} />
  );
};

export default UserInfo;
