"use client";

import { PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "./sidebar-context";

export function SidebarToggle() {
  const { isOpen, isMobile, toggle } = useSidebar();

  // On desktop, only show when sidebar is collapsed
  // On mobile, always show
  if (!isMobile && isOpen) return null;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      className="shrink-0 text-muted-foreground"
    >
      <PanelLeft className="h-4 w-4" />
      <span className="sr-only">Toggle sidebar</span>
    </Button>
  );
}
