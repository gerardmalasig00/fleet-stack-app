"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRightLeft,
  Bell,
  ChevronLeft,
  ChevronRight,
  Cross,
  Globe,
  Menu,
  Minus,
  Plus,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import AvatarWithLabel from "../ui/avatar-with-label";
import AppSearchInput from "./app-search-input";
import { Badge } from "../ui/badge";
import { ThemeButton } from "./theme-button";

const AppDrawer = () => {
  const [goal, setGoal] = React.useState(350);

  function onClick(adjustment: number) {
    setGoal(Math.max(200, Math.min(400, goal + adjustment)));
  }

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="flex flex-col gap-2  p-4 pb-0">
          <div className="flex items-center gap-2">
            <div className="w-full flex items-center gap-2">
              <Button variant="outline" className="rounded-lg">
                <Globe /> US
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-lg relative"
              >
                <Badge
                  className="absolute -top-2 -right-2"
                  variant="destructive"
                >
                  5
                </Badge>
                <Bell fill="black" />
              </Button>
              <ThemeButton />
            </div>
            <DrawerClose className="max-w-max">
              <X />
            </DrawerClose>
          </div>
          <AvatarWithLabel
            name="Gerardo Malasig"
            subtitle="test"
            src="https://github.com/shadcn.png"
            loading={false}
          />
          <AppSearchInput />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default AppDrawer;
