import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Handle({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={cn("absolute z-10 size-1.5 bg-mark", className)}
    />
  );
}

export function CropHandles() {
  return (
    <>
      <Handle className="-top-1 -left-1" />
      <Handle className="-top-1 -right-1" />
      <Handle className="-bottom-1 -left-1" />
      <Handle className="-bottom-1 -right-1" />
    </>
  );
}

export function CropFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("crop-settle relative border border-line bg-card", className)}>
      <CropHandles />
      {children}
    </div>
  );
}

export function CropMark({ children }: { children: ReactNode }) {
  return <span className="crop-mark-in bg-mark px-1">{children}</span>;
}
