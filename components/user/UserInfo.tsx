import React from "react";
import CurrentUserInfo from "./CurrentUserInfo";
import NormalUserInfo from "./NormalUserInfo";

interface Props {
  isCurrentUser: boolean;
  userData: Partial<User>;
  childId?: number; // Optional, used in NormalUserInfo
}

const UserInfo = ({ isCurrentUser, userData , childId}: Props) => {
  console.log("UserInfo rendered with userData:", childId);
  
  return isCurrentUser ? (
    <CurrentUserInfo user={userData} childId={childId}/>
  ) : (
    <NormalUserInfo user={userData} childId={childId} />
  );
};

export default UserInfo;
