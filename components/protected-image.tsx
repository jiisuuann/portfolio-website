"use client";

import Image, { type ImageProps } from "next/image";

// A convenience deterrent on artwork only; public image URLs remain accessible.
export function ProtectedImage(props: ImageProps) {
  return (
    <Image
      {...props}
      draggable={false}
      onDragStart={(event) => event.preventDefault()}
      onContextMenu={(event) => event.preventDefault()}
    />
  );
}
