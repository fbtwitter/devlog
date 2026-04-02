"use client";

import Link from "next/link";
import {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  Link as LinkIcon,
  File,
  Image,
  Folder,
  Star,
  Settings,
  PanelLeft,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { mockItemTypes, mockCollections, mockUser } from "@/lib/mock-data";
import { useSidebar } from "./sidebar-context";

const iconMap: Record<string, LucideIcon> = {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  Link: LinkIcon,
  File,
  Image,
};

function SidebarContent() {
  const { isMobile, toggle } = useSidebar();

  const favoriteCollections = mockCollections.filter((c) => c.isFavorite);
  const recentCollections = mockCollections.slice(0, 4);

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex h-14 shrink-0 items-center gap-2 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Code className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold">Devlog</span>
        </div>
        {!isMobile && (
          <Button
            variant="ghost"
            size="icon-sm"
            className="ml-auto text-muted-foreground"
            onClick={toggle}
          >
            <PanelLeft className="h-4 w-4" />
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1 px-3">
        {/* Types */}
        <div className="py-2">
          <p className="mb-1 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Types
          </p>
          <nav className="flex flex-col gap-0.5">
            {mockItemTypes.map((type) => {
              const Icon = iconMap[type.icon] ?? Code;
              return (
                <Link
                  key={type.id}
                  href={`/items/${type.name}s`}
                  className="group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                >
                  <Icon
                    className="h-4 w-4 shrink-0"
                    style={{ color: type.color }}
                  />
                  <span className="capitalize">{type.name}s</span>
                  {"isPro" in type && type.isPro && (
                    <span className="rounded bg-sidebar-primary/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-none text-sidebar-primary">
                      Pro
                    </span>
                  )}
                  <span className="ml-auto text-xs text-muted-foreground">
                    {type.count}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <Separator className="my-1" />

        {/* Collections */}
        <div className="py-2">
          <p className="mb-1 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Collections
          </p>
          <nav className="flex flex-col gap-0.5">
            {/* Favorites first, then recent */}
            {[
              ...favoriteCollections,
              ...recentCollections.filter(
                (c) => !favoriteCollections.some((f) => f.id === c.id),
              ),
            ].map((collection) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.id}`}
                className="group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
              >
                <Folder className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="truncate">{collection.name}</span>
                {collection.isFavorite && (
                  <Star className="ml-auto h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                )}
              </Link>
            ))}
          </nav>
        </div>
      </ScrollArea>

      <Separator />

      {/* User area */}
      <div className="flex shrink-0 items-center gap-2.5 p-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sm font-medium">
          {mockUser.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium">{mockUser.name}</span>
          <span className="truncate text-xs text-muted-foreground">
            {mockUser.email}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          className="ml-auto shrink-0 text-muted-foreground"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function AppSidebar() {
  const { isOpen, isMobile, setOpen } = useSidebar();

  // Mobile: use Sheet drawer
  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Sidebar Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate between types, collections, and settings
          </SheetDescription>
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop: collapsible sidebar
  return (
    <aside
      className="shrink-0 border-r border-border transition-[width] duration-200 ease-in-out overflow-hidden"
      style={{ width: isOpen ? "16rem" : "0px" }}
    >
      <div className="h-full w-64">
        <SidebarContent />
      </div>
    </aside>
  );
}
