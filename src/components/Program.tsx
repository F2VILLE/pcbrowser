"use client";

import { useState } from "react";

export default function Program({
  children,
  fullscreen = false,
  size = {
    width: 400,
    height: 400,
  },
  name,
  coordinates = { x: 0, y: 0 },
}: {
  children?: React.ReactNode;
  fullscreen?: boolean;
  size?: { width: number; height: number };
  coordinates?: { x: number; y: number };
  name: string;
}) {
  const processId =
    name.replace(/\s+/g, "-").toLowerCase() +
    "-process-" +
    Math.random().toString(36).substring(2, 15);
  const [windowCoordinates, setWindowCoordinates] = useState(coordinates);
  const [windowFullscreen, setWindowFullscreen] = useState(fullscreen);
  const [windowSize, setWindowSize] = useState(size);
  const dragHandler = (e: React.MouseEvent) => {
    if (windowFullscreen) return;
    const startX = e.clientX - windowCoordinates.x;
    const startY = e.clientY - windowCoordinates.y;

    const handleMouseMove = (e: MouseEvent) => {
      setWindowCoordinates({
        x: e.clientX - startX,
        y: e.clientY - startY,
      });
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    e.preventDefault(); // Prevent text selection
    e.stopPropagation(); // Prevent event from bubbling up

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  };
  return (
    <div
      id={processId}
      className={`absolute bg-gray-900/70 z-20 rounded-lg shadow-lg backdrop-blur-lg text-sm ${
        windowFullscreen ? "w-full h-full" : ""
      }`}
      style={
        windowFullscreen
          ? {}
          : {
              left: windowCoordinates.x,
              top: windowCoordinates.y,
              width: size.width,
              height: size.height,
            }
      }
    >
      <div
        className="text-white bg-gray-950 flex flex-row justify-between items-center rounded-t-lg p-2"
        onMouseDown={dragHandler}
      >
        <div className="flex-1 text-center text-gray-600">{name}</div>
        <div className="flex items-center gap-2 p-2">
          <div className="w-3 h-3 bg-green-500 rounded-full cursor-pointer" />
          <div className="w-3 h-3 bg-yellow-500 rounded-full cursor-pointer" onClick={
            () => {
                setWindowFullscreen(!windowFullscreen);
                if (windowFullscreen) {
                    setWindowSize(size);
                    setWindowCoordinates(coordinates);
                } else {
                    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
                    setWindowCoordinates({ x: 0, y: 0 });
                }
            }
          } />
          <div
            onClick={() => {
              const terminal = document.getElementById(processId);
              if (terminal) {
                terminal.remove();
              }
            }}
            className="w-3 h-3 bg-red-500 rounded-full cursor-pointer"
          />
        </div>
      </div>
      <div className="flex flex-col items-center justify-center h-full overflow-hidden">
        {children}
      </div>
    </div>
  );
}
