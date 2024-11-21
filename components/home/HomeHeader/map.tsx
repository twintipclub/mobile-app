import React from "react";
import { HomeHeader as ParentHomeHeader } from "@/components/home/HomeHeader/(parent)/HomeHeader";
import { HomeHeader as TeacherHomeHeader } from "@/components/home/HomeHeader/(teacher)/HomeHeader";
import { useUser } from "@/store/user-context";

const HOMEHEADERMAP = {
  parent: {
    booked: <ParentHomeHeader booked={true} />,
    unbooked: <ParentHomeHeader booked={false} />,
  },
  child: {
    booked: <ParentHomeHeader booked={true} />,
    unbooked: <ParentHomeHeader booked={false} />,
  },
  teacher: {
    booked: <TeacherHomeHeader booked={true} />,
    unbooked: <TeacherHomeHeader booked={false} />,
  },
};

const HomeHeaderMap = () => {
  const { userRole, userStatus } = useUser();
  return HOMEHEADERMAP[userRole][userStatus];
};

export default HomeHeaderMap;
