"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UseAppContext } from "@/context/Context";
import { HelpCircleIcon, MoonIcon, SunIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import PaletteList from "./PaletteList";

export default function AppSidebar() {
  const { theme, setTheme, previousPrompts } = UseAppContext();
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <Sidebar>
      <SidebarHeader className="p-2">
        <div className="flex flex-row items-center justify-between">
          <Image
            src={"/pantone.png"}
            alt="PalettePal logo"
            width={32}
            height={32}
          />
          <h1 className="text-2xl font-semibold">PalettePal</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <h1 className="font-semibold">Previous Prompts</h1>
          {
            previousPrompts &&
            <PaletteList previousPrompts={previousPrompts}/>
          }
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-2 flex flex-row space-x-2">
        {theme === "dark" ? (
          <SunIcon
            className="cursor-pointer hover:scale-110"
            onClick={() => setTheme("light")}
          />
        ) : (
          <MoonIcon
            className="cursor-pointer hover:scale-110"
            onClick={() => setTheme("dark")}
          />
        )}
        <HelpCircleIcon 
          className="cursor-pointer hover:scale-110"
          onClick={() => setIsHelpOpen(true)}
        />
      </SidebarFooter>

      <Dialog open={isHelpOpen} onOpenChange={setIsHelpOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>How to Use PalettePal</DialogTitle>
            <DialogDescription>
              Learn how to create beautiful AI-generated color palettes
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <h3 className="font-semibold">1. Generate Color Palettes</h3>
              <p className="text-sm text-muted-foreground">
                Enter a prompt describing the colors, mood, or theme you want. 
                For example: &quot;sunset colors&quot;, &quot;ocean blues&quot;, or &quot;autumn palette&quot;
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">2. View Your Palette</h3>
              <p className="text-sm text-muted-foreground">
                The AI will generate a color palette with hex codes and color blocks. 
                Click on any color to copy its hex code to your clipboard.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">3. Previous Prompts</h3>
              <p className="text-sm text-muted-foreground">
                Access your previously generated palettes from the sidebar on the left.
                Click on any previous prompt to regenerate that palette.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Sidebar>
  );
}
