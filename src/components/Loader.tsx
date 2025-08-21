"use client";

import { User } from "lucide-react";

export default function Loader() {
  return (
    <div
      className="flex flex-col items-center justify-center w-screen h-screen backdrop-blur-2xl absolute top-0 left-0 z-50 transition-opacity duration-1000"
      style={{ animation: "fadeOut .3s forwards ", animationDelay: ".2s" }}
    >
      <div className="flex flex-col items-center justify-center">
        <div className="flex justify-center items-center bg-gray-500 p-8 rounded-full shadow-lg backdrop-blur-lg">
          <User className="w-24 h-24" />
        </div>
        <h1 className="mt-4 text-xl">Logging in</h1>
        {/* login animation */}
        <div className="flex flex-col items-center mt-4 relative mt-12">
          <div className="loader">
            <div className="bg"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }
      `}</style>
    </div>
  );
}
