import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import NoSessions from "@/components/booking/NoSessions";
import GroupClassItem from "./GroupClassItem";

export interface GroupClass {
  title: string;
  fromHour: string;
  toHour: string;
  fromLevel: number;
  toLevel: number;
  fromStudents: number;
  toStudents: number;
  languages: string[];
  payPerDay: number;
  isRegistered: boolean;
}

interface Props {
  selectedDay: number;
}

export default function GroupClassesList({ selectedDay }: Props) {
  const [groupClasses, setGroupClasses] = useState<GroupClass[]>(DATA);

  useEffect(() => {
    // TODO: Fetch group classes based on selected day
    setGroupClasses(selectedDay === 0 ? DATA : []);
  }, [selectedDay]);

  const toggleRegister = (index: number) => () => {
    const updatedGroupClasses = groupClasses.map((groupClass, i) => {
      if (i === index) {
        return { ...groupClass, isRegistered: !groupClass.isRegistered };
      }
      return groupClass;
    });

    setGroupClasses(updatedGroupClasses);
  };

  return groupClasses.length !== 0 ? (
    <FlatList
      data={groupClasses}
      renderItem={({ item, index }) => (
        <GroupClassItem
          classData={item}
          onToggleRegister={toggleRegister(index)}
        />
      )}
      contentContainerStyle={{ gap: 16 }}
    />
  ) : (
    <NoSessions />
  );
}

const DATA: GroupClass[] = [
  {
    title: "Alpine Ski",
    fromHour: "8am",
    toHour: "4pm",
    fromLevel: 1,
    toLevel: 3,
    fromStudents: 5,
    toStudents: 10,
    languages: ["English", "French", "Arabic"],
    payPerDay: 150,
    isRegistered: false,
  },
  {
    title: "Freestyle Ski",
    fromHour: "8am",
    toHour: "4pm",
    fromLevel: 1,
    toLevel: 3,
    fromStudents: 5,
    toStudents: 10,
    languages: ["English", "French", "Arabic"],
    payPerDay: 150,
    isRegistered: false,
  },
  {
    title: "Alpine Ski",
    fromHour: "8am",
    toHour: "4pm",
    fromLevel: 1,
    toLevel: 3,
    fromStudents: 5,
    toStudents: 10,
    languages: ["English", "French", "Arabic"],
    payPerDay: 150,
    isRegistered: false,
  },
  {
    title: "Freestyle Ski",
    fromHour: "8am",
    toHour: "4pm",
    fromLevel: 1,
    toLevel: 3,
    fromStudents: 5,
    toStudents: 10,
    languages: ["English", "French", "Arabic"],
    payPerDay: 150,
    isRegistered: false,
  },
];
