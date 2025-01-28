import ToggleButtonsGroup from "@/components/common/ToggleButtonsGroup";
import { SessionType } from "./index";

interface Props {
  sessionTypeChanges: SessionType;
  onSessionTypeChanges: (value: SessionType) => void;
}

export default function Footer({
  sessionTypeChanges,
  onSessionTypeChanges,
}: Props) {
  return (
    <ToggleButtonsGroup
      value={sessionTypeChanges}
      onValueChange={(value: string) =>
        onSessionTypeChanges(value as SessionType)
      }
      items={ITEMS}
      className="flex-1"
    />
  );
}

const ITEMS = [
  { label: "Group Classes", value: "group-classes" },
  { label: "Private Sessions", value: "private-sessions" },
];
