"use client";
import ThemeToggle from "@/src/helper/toggle-theme";
import NavigationMenuComponent from "./navigation-menu";
import { Dispatch, SetStateAction } from "react";
import { Menu, Wallet } from "lucide-react";
interface HeaderMenuProps {
  showSidebar: boolean;
  setShowSidebar: Dispatch<SetStateAction<boolean>>;
}

const HeaderComponent = ({ showSidebar, setShowSidebar }: HeaderMenuProps) => {
  return (
    <div className="w-full fixed top-0 z-50 flex justify-between items-center h-[80px] lg:px-24 px-4 backdrop-blur-xl shadow-lg dark:shadow-white/10">
      <div className="lg:flex items-center justify-start  w-1/3 hidden">
        <NavigationMenuComponent />
      </div>

      <div
        className="flex lg:hidden items-center justify-start w-1/3"
        onClick={() => setShowSidebar(!showSidebar)}
      >
        <Menu />
      </div>

      <div className="flex items-center justify-center w-1/3">
        <div className="w-8 h-8 flex items-center justify-center bg-dark-success-light text-dark-success-dark rounded-lg">
          <Wallet className="m-2" />
        </div>

        <p className="text-bodySm lg:text-subtitle ml-2 font-bold">
          Aurora markets
        </p>
      </div>

      <div className="flex justify-end w-1/3">
        <ThemeToggle />
      </div>
    </div>
  );
};

export default HeaderComponent;
