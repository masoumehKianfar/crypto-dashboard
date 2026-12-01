"use client";

import FooterComponent from "@/src/components/organisms/footer";
import HeaderComponent from "@/src/components/organisms/header";
import MarketTickerComponent from "@/src/components/organisms/market-ticker";
import SideBarComponent from "@/src/components/organisms/side-bar";
import { PropsWithChildren, useState } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  const [showSidebar, setShowSidebar] = useState<boolean>(false);

  return (
    <div className="h-screen pt-[80px] overflow-y-auto hide-scrollbar">
      <HeaderComponent
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />

      {showSidebar && (
        <SideBarComponent
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
        />
      )}

      <MarketTickerComponent />

      <div className=" w-full px-2  lg:px-[100px] flex-1 pb-8">{children}</div>

      <FooterComponent />
    </div>
  );
};

export default Layout;
