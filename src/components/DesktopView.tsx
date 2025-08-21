"use client";
import Image from "next/image";
import DesktopIcons from "./DesktopIcons";

export default function DesktopView() {
  
  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen bg-black" id="desktop">
      <Image
        src="/images/wallpaper1.jpg"
        alt="Desktop Background"
        width={1920}
        height={1080}
        className="object-cover w-full h-full absolute top-0 left-0 brightness-75"
      />
      <DesktopIcons />
    </div>
  );
}
