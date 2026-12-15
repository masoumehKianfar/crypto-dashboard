interface stringSlicerProps {
  text: string;
  slice: number;
}

const stringSlicer = ({ text, slice }: stringSlicerProps) => {
  return text && text.length > slice ? text.slice(0, slice) + "..." : text;
};

export default stringSlicer;
