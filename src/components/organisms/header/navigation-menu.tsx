"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/shadcn/components/ui/navigation-menu";
import { headerRoots } from "./data";
import NavLinksComponent from "../../atoms/nav-links";
import { usePathname } from "next/navigation";

const NavigationMenuComponent = () => {
  const pathname = usePathname();

  return (
    <div>
      <NavigationMenu>
        <NavigationMenuList>
          {headerRoots.map((item) => (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink asChild>
                <NavLinksComponent
                  href={item.href}
                  active={pathname === item.href}
                >
                  {item.title}
                </NavLinksComponent>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};

export default NavigationMenuComponent;
