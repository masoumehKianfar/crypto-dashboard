"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shadcn/components/ui/select";
import { SelectComponentProps } from "./type";

const SelectComponent = ({
  options,
  value,
  onValueChange,
  contentClassName = "dark:bg-dark-primary-lighter",
}: SelectComponentProps) => {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>

      <SelectContent className={contentClassName}>
        <SelectGroup>
          {options.map((item) => (
            <SelectItem
              key={item.value}
              value={item.value}
              className="hover:bg-dark-gray-lighter/30 cursor-pointer"
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default SelectComponent;
