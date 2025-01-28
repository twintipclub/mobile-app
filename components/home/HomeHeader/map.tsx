import React from "react";
import { HomeHeader as ChildHomeHeader } from "@/components/home/HomeHeader/(child)/HomeHeader";
import { HomeHeader as ParentHomeHeader } from "@/components/home/HomeHeader/(parent)/HomeHeader";
import { HomeHeader as TeacherHomeHeader } from "@/components/home/HomeHeader/(teacher)/HomeHeader";
import { useUser } from "@/store/user-context";

const HOME_HEADER_MAP = {
  user: {
    booked: <ParentHomeHeader booked={true} />,
    unbooked: <ParentHomeHeader booked={false} />,
    review: null,
  },
  athlete: {
    booked: <ChildHomeHeader booked={true} />,
    unbooked: <ChildHomeHeader booked={false} />,
    review: null,
  },
  coach: {
    booked: <TeacherHomeHeader booked={true} />,
    unbooked: <TeacherHomeHeader booked={false} />,
    review: <TeacherHomeHeader booked={true} />,
  },
};

const HomeHeaderMap = () => {
  const { user, userStatus } = useUser();
  return user?.role && HOME_HEADER_MAP[user.role][userStatus];
};

export default HomeHeaderMap;
