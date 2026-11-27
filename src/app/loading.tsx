import React from "react";
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-studio px-5 sm:px-8 lg:px-10 py-16 space-y-8">
      <Skeleton className="h-8 w-44" />
      <Skeleton className="h-16 w-3/4" />
      <Skeleton className="h-6 w-1/2" />
      <div className="grid gap-6 md:grid-cols-3 pt-6">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    </div>
  );
}
