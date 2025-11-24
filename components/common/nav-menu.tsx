"use client";

import {
  Calendar,
  Ellipsis,
  LayoutDashboard,
  Map,
  Server,
  Settings,
  ShieldUser,
  Truck,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import Link from "next/link";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useClientMediaQuery } from "@/hooks/use-client-media-query";

interface IMenuItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  subMenus?: IMenuItem[];
}

const navMenus: IMenuItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: <LayoutDashboard fill="black" />,
  },
  {
    label: "Administrator",
    href: "/admin",
    icon: <ShieldUser fill="black" />,
  },
  {
    label: "Vehicles",
    href: "/vehicles",
    icon: <Truck fill="black" />,
  },
  {
    label: "Map",
    href: "/map",
    icon: <Map fill="black" />,
  },
  {
    label: "Calendar",
    href: "/calendar",
    icon: <Calendar fill="black" />,
  },
  {
    label: "Server",
    href: "/server",
    icon: <Server fill="black" />,
  },
  {
    label: "Other",
    href: "/other",
    icon: <Ellipsis fill="black" />,
    subMenus: [
      {
        label: "Sub Menu 1",
        href: "/other/sub-menu-1",
      },
    ],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings fill="black" />,
  },
];

const NavMenu = () => {
  const { isReady, queryMatches: isMobile } =
    useClientMediaQuery("(max-width: 768px)");
  if (!isReady && isMobile === null) return null; // prevents hydration mismatch
  return (
    <NavigationMenu viewport={isMobile as boolean} suppressHydrationWarning>
      <NavigationMenuList className="flex-wrap md:flex-nowrap">
        {navMenus.map((item) =>
          item?.subMenus ? (
            <NavigationMenuItem key={item.label} className="w-full">
              <NavigationMenuTrigger className="w-full justify-start">
                {item?.icon && item.icon} {item.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  {item?.subMenus.map((subItem) => (
                    <NavigationMenuLink
                      key={subItem.label}
                      asChild
                      className="w-full"
                    >
                      <Link
                        href={subItem.href}
                        className="w-full flex flex-row items-center"
                      >
                        {subItem?.icon && item.icon}
                        <p>{subItem.label}</p>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={item.label} className="w-full">
              <NavigationMenuLink asChild className="w-full">
                <Link
                  href={item.href}
                  className="w-full flex flex-row items-center"
                >
                  {item?.icon && item.icon}
                  <p>{item.label}</p>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          )
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default NavMenu;
