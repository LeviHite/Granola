"use client";

import dynamic from "next/dynamic";

const MapViewInner = dynamic(() => import("./MapViewInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-48 w-full items-center justify-center rounded-2xl border-2 border-dashed border-spruce/20 bg-spruce-light text-sm font-medium text-spruce">
      Loading map…
    </div>
  ),
});

export default MapViewInner;
