import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { router, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-root-toast";
import { getMe } from "@/services/profile/getMe";
// import { getProfile } from "@/services/profile/getProfile";
import { useApiMutation } from "@/hooks/useApiMutation";

// Types remain the same
export type UserRoleProp = "parent" | "child" | "teacher";
export type UserStatusProp = "booked" | "unbooked" | "review";
export type CreditCardProp = string | null;

export type UserContextProps = {
  userRole: UserRoleProp;
  userStatus: UserStatusProp;
  creditCard: CreditCardProp;
  setCreditCard: React.Dispatch<React.SetStateAction<CreditCardProp>>;
  setUserRole: Dispatch<SetStateAction<UserRoleProp>>;
  setUserStatus: Dispatch<SetStateAction<UserStatusProp>>;
  user: User | null;
  patchUser: (updatedUserProps: Partial<User>) => void;
  resetUser: () => void;
};

const UserContext = createContext<UserContextProps | null>(null);

// Add these type guard functions at the top level
function isParentUser(user: User): user is ParentUser {
  return user.roles.includes("user");
}

function isTeacherUser(user: User): user is TeacherUser {
  return user.roles.includes("coach");
}

function isChildUser(user: User): user is ChildUser {
  return user.roles.includes("athlete");
}

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRoleProp>("teacher");
  const [userStatus, setUserStatus] = useState<UserStatusProp>("booked");
  const [creditCard, setCreditCard] = useState<CreditCardProp>(null);
  const [user, setUser] = useState<User | null>(null);
  const { mutate } = useApiMutation({
    mutationKey: ["current-user"],
    mutationFn: getMe,
  });
  const { token: paramToken } = useLocalSearchParams<{ token: string }>();

  const resetUser = () => {
    setUser(null);
    AsyncStorage.multiRemove(["token", "id"]);
  };

  // Load user token from AsyncStorage on mount
  useEffect(() => {
    const loadUser = async () => {
      if (paramToken) return;

      try {
        const [storedToken, storedId] = (
          await AsyncStorage.multiGet(["token", "id"])
        ).map((item) => item[1]);

        if (storedToken && storedId) {
          router.replace("/splash-screen");
          console.log("Stored token:", storedToken, "Stored id:", storedId);
          mutate(
            {},
            {
              onSuccess: (data) => {
                console.log("User data loaded successfully:", data);
                patchUser({
                  id: JSON.parse(storedId),
                  token: JSON.parse(storedToken),
                  firstName: data.firstName,
                  lastName: data.lastName,
                  email: data.email || "",
                  phone: data.phone || "",
                  roles: data.roles as UserRole[],
                  avatar: data.avatar,
                  nationality: data.nationality,
                  homeDistrict: data.homeDistrict,
                  homeCity: data.homeCity,
                  homeAddress: data.homeAddress,
                });
                /*
                  {"avatar": null, "email": "Badr@ynsil.com", "firstName": "", "homeAddress": "", "homeCity": "", "homeDistrict": "", "id": 123, "lastName": "", "nationality": "United Kingdom", "phone": "123456789", "role": "user", "spokenLanguages": null, "statistics": {"avgSessionDuration": "-8,314.88h", "currentLevel": 1, "sessionsAttended": 8}}
                */
                router.replace("/home");
              },
              onError: (error) => {
                console.error("Failed to load user:", error);
                Toast.show("Failed to load user, please try again later", {
                  duration: Toast.durations.LONG,
                  position: Toast.positions.BOTTOM,
                  backgroundColor: "red",
                  textColor: "white",
                });
                resetUser();
                router.replace("/");
              },
            },
          );
        }
      } catch (error) {
        console.error("Failed to load user token:", error);
      }
    };

    loadUser();
  }, [mutate]);

  // Save user token to AsyncStorage when user state changes
  useEffect(() => {
    const saveUserToken = async () => {
      try {
        if (user?.token) {
          await AsyncStorage.setItem("token", JSON.stringify(user?.token));
        }
      } catch (error) {
        console.error("Failed to save user token:", error);
      }
    };

    saveUserToken();
  }, [user?.token]);

  // Save user id to AsyncStorage when user state changes
  useEffect(() => {
    const saveUserId = async () => {
      try {
        if (user?.id) {
          await AsyncStorage.setItem("id", JSON.stringify(user?.id));
        }
      } catch (error) {
        console.error("Failed to save user id:", error);
      }
    };

    saveUserId();
  }, [user?.id]);

  const patchUser = (updatedUserProps: Partial<User>) => {
    setUser((prevUser) => {
      if (!prevUser || Object.keys(prevUser)[0] === "token")
        return { ...(prevUser || {}), ...updatedUserProps } as User;

      // Using type guards to ensure type safety
      if (isParentUser(prevUser)) {
        return { ...prevUser, ...(updatedUserProps as Partial<ParentUser>) };
      }
      if (isTeacherUser(prevUser)) {
        return { ...prevUser, ...(updatedUserProps as Partial<TeacherUser>) };
      }
      if (isChildUser(prevUser)) {
        return { ...prevUser, ...(updatedUserProps as Partial<ChildUser>) };
      }

      return prevUser;
    });
  };

  return (
    <UserContext.Provider
      value={{
        userRole,
        userStatus,
        setUserRole,
        setUserStatus,
        creditCard,
        setCreditCard,
        user,
        patchUser,
        resetUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("User context is not available");
  }
  return context;
};
