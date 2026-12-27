import { LightColors } from "@/src/theme/color";
import { PuffLoader } from "react-spinners";

const LoadingPage = () => {
  return (
    <div className="flex items-center justify-center w-full h-screen bg-light-primary-light/30">
      <PuffLoader color={LightColors.primary.light} />
    </div>
  );
};

export default LoadingPage;
