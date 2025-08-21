import { ReactNode } from "react";

export default function TaskBarIcon({
  name,
  icon,
  onClick
}: {
  name: string;
  icon: ReactNode;
    onClick?: (MouseEvent: React.MouseEvent<HTMLDivElement>) => void;
}) {
  return (
    <div onClick={onClick} className="flex items-center justify-center w-10 h-10 bg-gray-700/60 text-sm backdrop-blur-lg rounded-full hover:bg-gray-600/50 cursor-pointer">
      {icon}
    </div>
  );
}
