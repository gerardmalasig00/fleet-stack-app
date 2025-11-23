"use client";
import { Button } from "../ui/button";
import { Bell, Globe } from "lucide-react";
import { Badge } from "../ui/badge";
import { ThemeButton } from "./theme-button";
import AvatarWithLabel from "../ui/avatar-with-label";
import { useMediaQuery } from "@/hooks/use-media-query";
import AppDrawer from "./app-drawer";
import AppSearchInput from "./app-search-input";

const AppMenu = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return isMobile ? (
    <AppDrawer />
  ) : (
    <>
      <AppSearchInput />
      <div className="flex items-center gap-2">
        <Button variant="outline" className="rounded-lg">
          <Globe /> US
        </Button>
        <Button variant="outline" size="icon" className="rounded-lg relative">
          <Badge className="absolute -top-2 -right-2" variant="destructive">
            5
          </Badge>
          <Bell fill="black" />
        </Button>
        <ThemeButton />
        <AvatarWithLabel
          name="Gerardo Malasig"
          subtitle="test"
          src="https://github.com/shadcn.png"
          loading={false}
        />
      </div>
    </>
  );
};

export default AppMenu;
