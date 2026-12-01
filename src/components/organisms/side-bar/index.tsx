"use client";

import { Sheet, SheetContent } from "@/shadcn/components/ui/sheet";
import { Dispatch, SetStateAction } from "react";
import NavLinksComponent from "../../atoms/nav-links";
import { usePathname } from "next/navigation";
import { sideBarRoots } from "./data";

interface SideBarComponentProps {
  showSidebar: boolean;
  setShowSidebar: Dispatch<SetStateAction<boolean>>;
}

const SideBarComponent = ({
  showSidebar,
  setShowSidebar,
}: SideBarComponentProps) => {
  const pathname = usePathname();

  return (
    <div>
      <Sheet open={showSidebar} onOpenChange={setShowSidebar}>
        <SheetContent side="left" className="w-[260px] mt-6">
          <div className="mt-6 flex flex-col gap-3">
            {sideBarRoots.map((item) => (
              <div
                className="pb-4"
                key={item.href}
                onClick={() => setShowSidebar(false)}
              >
                <NavLinksComponent
                  href={item.href}
                  active={pathname === item.href}
                >
                  {item.title}
                </NavLinksComponent>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default SideBarComponent;
