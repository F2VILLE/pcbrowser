"use client";
import Terminal from "./apps/Terminal";
import DesktopView from "./DesktopView";
import Program from "./Program";
import TaskBar from "./TaskBar";

export default function OSView() {
  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        return false;
      }}
      className="flex flex-col items-center justify-center h-screen"
    >
      <DesktopView />
      <div id="appContainer" className="absolute top-0 left-0 w-fit h-fit"></div>
      <TaskBar />
    </div>
  );
}
