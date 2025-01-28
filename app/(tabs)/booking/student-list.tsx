import { useEffect, useMemo, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { FlatList, View } from "react-native";
import debounce from "@/lib/debounce";
import EmptyStudents from "@/components/booking/StudentsList/EmptyStudents";
import Header from "@/components/booking/StudentsList/Header";
import StudentItem, {
  Student,
} from "@/components/booking/StudentsList/StudentItem";
import Divider from "@/components/common/Divider";
import ScreenContainer from "@/components/common/ScreenContainer";
import SearchBar from "@/components/common/SearchBar";
import Button from "@/components/ui/Button";
import AvatarPlaceholder from "@/assets/images/avatar-placeholder.png";
import DummyProfileImage from "@/assets/images/dummy-profile-image.jpg";

export default function StudentList() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const [searchQuery, setSearchQuery] = useState("");
  const [students, setStudents] = useState(STUDENTS);
  const [filteredStudents, setFilteredStudents] = useState(STUDENTS);

  const handleBack = () => {
    router.back();
  };

  const toggleStudentAddition = (index: number) => () => {
    setStudents((prev) =>
      prev.map((student, i) => {
        if (i === index) {
          return {
            ...student,
            isAdded: !student.isAdded,
          };
        }
        return student;
      }),
    );
  };

  const debouncedSearch = useMemo(
    () =>
      debounce((query: string) => {
        setFilteredStudents(
          students.filter((student) =>
            student.name.toLowerCase().includes(query.toLowerCase()),
          ),
        );
      }, 300),
    [students],
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  useEffect(() => {
    setFilteredStudents(students);
  }, [students]);

  const renderItem = ({ item, index }: { item: Student; index: number }) => (
    <StudentItem
      item={item}
      index={index}
      toggleStudentAddition={toggleStudentAddition}
    />
  );

  const handleConfirm = () => {
    // TODO: Implement confirm logic
    router.push({
      pathname: "/booking/[id]",
      params: { id: sessionId },
    });
  };

  return (
    <>
      <Header handleBack={handleBack} />
      <View className="p-4 bg-white">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </View>
      <ScreenContainer className="pt-0">
        {filteredStudents.length > 0 ? (
          <FlatList
            data={filteredStudents}
            renderItem={renderItem}
            ItemSeparatorComponent={Divider}
          />
        ) : (
          <EmptyStudents />
        )}
        <View className="gap-4">
          <Divider className="-mx-4" />
          <Button
            containerClassName="bg-primary-500"
            textColor="#fff"
            onPress={handleConfirm}
          >
            Confirm
          </Button>
        </View>
      </ScreenContainer>
    </>
  );
}

const STUDENTS: Student[] = [
  {
    image: DummyProfileImage,
    name: "John Doe",
    level: "8",
    isAdded: true,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "8",
    isAdded: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "8",
    isAdded: false,
  },
  {
    image: DummyProfileImage,
    name: "John Doe",
    level: "8",
    isAdded: true,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "8",
    isAdded: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "8",
    isAdded: false,
  },
  {
    image: AvatarPlaceholder,
    name: "Sarah",
    level: "8",
    isAdded: false,
  },
];
