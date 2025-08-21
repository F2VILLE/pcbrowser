import {
  Bell,
  Chrome,
  CircleDot,
  Folder,
  Rss,
  Settings,
  Speaker,
  Terminal as TerminalIcon,
} from "lucide-react";
import TaskBarIcon from "./TaskBarIcon";
import Terminal from "./apps/Terminal";
import { createRoot } from "react-dom/client";
export default function TaskBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full h-12 bg-gray-700/60 backdrop-blur-lg flex items-center justify-between px-4">
      <div className="text-white">
        <CircleDot width={32} height={32} />
      </div>
      <div className="text-white flex flex-row justify-between gap-4">
        <TaskBarIcon name="explorer" icon={<Folder />} />
        <TaskBarIcon name="browser" icon={<Chrome />} />
        <TaskBarIcon
          name="terminal"
          icon={<TerminalIcon />}
          onClick={() => {
            // create react node <Terminal />
            const appContainer = document.querySelector("#appContainer");
            if (!appContainer) return;
            const terminalComponent = <Terminal />;
            const root = createRoot(appContainer);
            root.render(terminalComponent);
          }}
        />
        <TaskBarIcon name="settings" icon={<Settings />} />
      </div>
      <div className="text-white flex flex-row justify-between gap-4">
        <Rss width={20} height={20} />
        <Speaker width={20} height={20} />
        <Bell width={20} height={20} />
      </div>
    </div>
  );
}
