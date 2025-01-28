import { TextInput, View } from "react-native";
import { colors } from "@/constants/constants";
import { SearchIcon } from "@/constants/icons";

interface Props {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  placeholder = "Search",
}: Props) {
  return (
    <View className="px-4 h-14 flex-row items-center bg-[#f5f5f5] rounded-xl">
      <SearchIcon />
      <TextInput
        placeholder={placeholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
        className="flex-1"
        cursorColor={colors.primary[500]}
      />
    </View>
  );
}
