import React, { createContext, useContext, useState } from "react";

// Types
export type UserRoleProp = "parent" | "child" | "teacher";
export type UserStatusProp = "booked" | "unbooked";

export type UserContextProps = {
  userRole: UserRoleProp;
  userStatus: UserStatusProp;
  setUserRole: React.Dispatch<React.SetStateAction<UserRoleProp>>;
  setUserStatus: React.Dispatch<React.SetStateAction<UserStatusProp>>;
};

const UserContext = createContext<UserContextProps | null>(null);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRoleProp>("teacher");
  const [userStatus, setUserStatus] = useState<UserStatusProp>("booked");

  return (
    <UserContext.Provider
      value={{ userRole, userStatus, setUserRole, setUserStatus }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("user is not exist");
  }
  return context;
};
