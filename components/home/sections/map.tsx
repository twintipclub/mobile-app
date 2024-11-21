import { GoodToKnow as ParentGoodToKnow } from "@/components/home/sections/(parent)/GoodToKnow";
import { GoogleMap as ParentGoogleMap } from "@/components/home/sections/(parent)/GoogleMap";
import { OurClasses as ParentOurClasses } from "@/components/home/sections/(parent)/OurClasses";
import { StudentsAttending as TeacherStudentsAttending } from "@/components/home/sections/(teacher)/StudentsAttending";
import { Support as TeacherSupport } from "@/components/home/sections/(teacher)/Support";
import { useUser } from "@/store/user-context";

const HOMESECTIONSMAP = {
  parent: {
    booked: (
      <>
        <ParentGoodToKnow />
        <ParentGoogleMap />
      </>
    ),
    unbooked: (
      <>
        <ParentGoodToKnow />
        <ParentOurClasses />
        <ParentGoogleMap />
      </>
    ),
  },
  child: {
    booked: (
      <>
        <ParentGoodToKnow />
        <ParentOurClasses />
        <ParentGoogleMap />
      </>
    ),
    unbooked: (
      <>
        <ParentGoodToKnow />
        <ParentGoogleMap />
      </>
    ),
  },
  teacher: {
    booked: (
      <>
        <TeacherStudentsAttending />
        <ParentGoodToKnow />
      </>
    ),
    unbooked: (
      <>
        <TeacherSupport />
      </>
    ),
  },
};

const HomeSectionsMap = () => {
  const { userRole, userStatus } = useUser();
  return HOMESECTIONSMAP[userRole][userStatus];
};

export default HomeSectionsMap;
