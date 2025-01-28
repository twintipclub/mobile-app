import React, { useState } from "react";
import { Link } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { Checkbox } from "react-native-paper";
import Divider from "@/components/common/Divider";
import AccountCard from "@/components/home/HomeHeader/(parent)/ChangeAccountSheet/AccountCard";

type StudentCheckListProps = {
  childrenData: Partial<ChildUser>[];
};

export const StudentsCheckList = ({ childrenData }: StudentCheckListProps) => {
  const [selectedAccounts, setSelectedAccounts] = useState<number[]>([]);

  const toggleAccountSelection = (index: number) => {
    setSelectedAccounts((prevSelected) =>
      prevSelected.includes(index)
        ? prevSelected.filter((i) => i !== index)
        : [...prevSelected, index],
    );
  };

  const renderAccountCard = ({
    item,
    index,
  }: {
    item: Partial<ChildUser>;
    index: number;
  }) => (
    <View className="flex-row items-center justify-between">
      <Link
        href={{
          pathname: "/user/[id]",
          params: { id: item.id || 1 },
        }}
      >
        <AccountCard
          profileImage={item.avatar}
          name={`${item.firstName} ${item.lastName}`}
          level={item.level || "1"}
        />
      </Link>
      <Pressable onPress={() => toggleAccountSelection(index)}>
        <View className="flex-row items-center">
          {selectedAccounts.includes(index) && (
            <Text className="mr-1 text-sm font-roboto-500 font-medium text-black">
              Checked in
            </Text>
          )}
          <Checkbox
            status={selectedAccounts.includes(index) ? "checked" : "unchecked"}
            onPress={() => toggleAccountSelection(index)}
          />
        </View>
      </Pressable>
    </View>
  );
  return (
    <FlatList
      data={childrenData}
      renderItem={renderAccountCard}
      keyExtractor={(item, index) => index.toString()}
      ItemSeparatorComponent={() => <Divider size={12} />}
      scrollEnabled={false}
    />
  );
};
