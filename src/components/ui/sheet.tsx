"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  side = "bottom",
  title,
  className,
  children,
}: {
  side?: "bottom" | "right";
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[80] bg-obsidian/60 backdrop-blur-sm data-[state=open]:animate-in" />
      <Dialog.Content
        className={cn(
          "fixed z-[90] bg-ivory text-obsidian shadow-2xl outline-none",
          side === "bottom" && "inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-3xl",
          side === "right" && "inset-y-0 right-0 h-dvh w-full max-w-md overflow-y-auto",
          className,
        )}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-obsidian/10 bg-ivory/95 px-6 py-4 backdrop-blur">
          <Dialog.Title className="font-serif text-2xl">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">{title}</Dialog.Description>
          <Dialog.Close aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-obsidian/15">
            <X className="h-4 w-4" />
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
