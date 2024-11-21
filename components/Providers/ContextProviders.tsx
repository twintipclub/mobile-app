import React from "react";
import { UserProvider } from "@/store/user-context";

const ContextProviders = ({ children }: { children: React.ReactNode }) => {
  return <UserProvider>{children}</UserProvider>;
};

export default ContextProviders;
