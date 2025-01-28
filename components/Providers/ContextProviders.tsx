import React from "react";
import { BookingProvider } from "@/store/booking-context";
import { UserProvider } from "@/store/user-context";

const ContextProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <UserProvider>
      <BookingProvider>{children}</BookingProvider>
    </UserProvider>
  );
};

export default ContextProviders;
