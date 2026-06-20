"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils/cn";

const Tabs = TabsPrimitive.Root;

const TabsList = ({ className, ...props }: TabsPrimitive.TabsListProps) => (
  <TabsPrimitive.List
    className={cn("inline-flex h-12 items-center rounded-full bg-white/6 p-1 text-body-copy", className)}
    {...props}
  />
);

const TabsTrigger = ({ className, ...props }: TabsPrimitive.TabsTriggerProps) => (
  <TabsPrimitive.Trigger
    className={cn(
      "inline-flex min-h-10 items-center justify-center rounded-full px-4 text-sm font-bold transition data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-red-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      className,
    )}
    {...props}
  />
);

const TabsContent = ({ className, ...props }: TabsPrimitive.TabsContentProps) => (
  <TabsPrimitive.Content
    className={cn("mt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", className)}
    {...props}
  />
);

export { Tabs, TabsContent, TabsList, TabsTrigger };
