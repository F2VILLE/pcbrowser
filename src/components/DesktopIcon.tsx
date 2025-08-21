"use client";

import { Link } from "lucide-react";
import { MouseEventHandler, useState } from "react";

type DesktopIconType = "component" | "iframe" | "link";

export default function DesktopIcon({
    id,
  name,
  icon,
  type,
  target,
  selected,
  onClick
}: {
    id: string;
  name: string;
  icon: string;
  type: DesktopIconType;
  target: string;
  selected: boolean;
  onClick: MouseEventHandler<HTMLDivElement>;
}) {
    const handleDoubleClick = () => {
        if (type === "link") {
            window.open(target, "_blank");
        } else if (type === "component") {
            // Handle component type
        } else if (type === "iframe") {
            // Handle iframe type
        }
    }
  return (
    <div data-icon-id={id}
    onDoubleClick={handleDoubleClick}
    onClick={(e) => {
        onClick(e)
    }} className={"relative flex flex-col w-24 h-24 items-center justify-center p-2 border-transparent border-2 " + (selected ? " bg-gray-200/25 border-gray-200/20" : "hover:bg-gray-200/20 hover:border-2 hover:border-gray-200/15")}>
      <img
        src={icon}
        alt={name}
        className="w-16 h-16 select-none"
        draggable={false}
      />
      {type == "link" && (
        <Link className="absolute w-6 h-6 rounded-sm text-blue-400 bg-gray-300 p-1 bottom-8 right-4 shadow-gray-900 shadow-2xl" />
      )}
      <span className="text-sm text-center select-none">{name}</span>
    </div>
  );
}
