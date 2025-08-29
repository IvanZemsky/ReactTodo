import { Tabs, Tab } from "@mui/material";
import { TODO_LIST_TYPES } from "../model/const";

type Props = {
  value: number;
  onChange?: (event: React.SyntheticEvent, value: number) => void;
};

export function TodoTabs({ value, onChange }: Props) {
  return (
    <Tabs value={value} onChange={onChange}>
      {TODO_LIST_TYPES.map((label) => (
        <Tab key={label} label={label} />
      ))}
    </Tabs>
  );
}
