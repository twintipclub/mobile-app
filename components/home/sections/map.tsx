import { GoodToKnow as ParentGoodToKnow } from "@/components/home/sections/(parent)/GoodToKnow";
import { GoogleMap as ParentGoogleMap } from "@/components/home/sections/(parent)/GoogleMap";
import { OurClasses as ParentOurClasses } from "@/components/home/sections/(parent)/OurClasses";
import { StudentsAttending as TeacherStudentsAttending } from "@/components/home/sections/(teacher)/StudentsAttending";
import { StudentsReview as TeacherStudentsReview } from "@/components/home/sections/(teacher)/StudentsReview";
import { Support as TeacherSupport } from "@/components/home/sections/(teacher)/Support";
import { useUser } from "@/store/user-context";

const HOME_SECTIONS_MAP = {
  user: {
    booked: (
      <>
        {/* <ParentGoodToKnow /> */}
        <ParentGoogleMap />
      </>
    ),
    unbooked: (
      <>
        {/* <ParentGoodToKnow /> */}
        <ParentOurClasses />
        <ParentGoogleMap />
      </>
    ),
    review: null,
  },
  athlete: {
    booked: (
      <>
        {/* <ParentGoodToKnow /> */}
        <ParentGoogleMap />
      </>
    ),
    unbooked: (
      <>
        {/* <ParentGoodToKnow /> */}
        <ParentOurClasses />
        <ParentGoogleMap />
      </>
    ),
    review: null,
  },
  coach: {
    booked: (
      <>
        <TeacherStudentsAttending />
        {/* <ParentGoodToKnow /> */}
      </>
    ),
    unbooked: (
      <>
        <TeacherSupport />
      </>
    ),
    review: (
      <>
        <TeacherStudentsReview />
      </>
    ),
  },
};

const HomeSectionsMap = () => {
  const { user, userStatus } = useUser();
  return user?.role && HOME_SECTIONS_MAP[user.role][userStatus];
};

export default HomeSectionsMap;
