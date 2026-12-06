export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectComponentProps {
  options: SelectOption[];
  value?: string;
  onValueChange: (value: string) => void;
  contentClassName?: string;
}
