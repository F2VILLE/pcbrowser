"use client";
import { useEffect, useState } from "react";
import DesktopIcon from "./DesktopIcon";
import DesktopContextMenu from "./DesktopContextMenu";

export default function DesktopIcons() {
  const [selected, setSelected] = useState<string[]>([]);
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuCoordinates, setContextMenuCoordinates] = useState({
    x: 0,
    y: 0,
  });
  const handleClickIcon = (id: string) => {
    setSelected([id]);
  };

  const handleClickBackground = () => {
    setSelected([]);
  };

  useEffect(() => {
    const desktopElement = document.querySelector("#desktop") as HTMLDivElement;

    if (!desktopElement) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (event.button === 0) {
        const selection = document.createElement("div");
        selection.className = "absolute bg-blue-500 opacity-50";
        selection.style.left = `${event.clientX}px`;
        selection.style.top = `${event.clientY}px`;
        selection.dataset.startX = `${event.clientX}`;
        selection.dataset.startY = `${event.clientY}`;
        selection.style.width = "0px";
        selection.style.height = "0px";
        desktopElement.appendChild(selection);

        const handleMouseMove = (event: MouseEvent) => {
          const startX = parseInt(selection.dataset.startX || "0");
          const startY = parseInt(selection.dataset.startY || "0");
          const currentX = event.clientX;
          const currentY = event.clientY;

          const constrainedX = Math.min(
            Math.max(currentX, 0),
            window.innerWidth
          );
          const constrainedY = Math.min(
            Math.max(currentY, 0),
            window.innerHeight - 64
          ); // 64px for the taskbar

          const width = Math.abs(constrainedX - startX);
          const height = Math.abs(constrainedY - startY);

          selection.style.width = `${width}px`;
          selection.style.height = `${height}px`;

          if (constrainedX < startX) {
            selection.style.left = `${constrainedX}px`;
          }
          if (constrainedY < startY) {
            selection.style.top = `${constrainedY}px`;
          }
        };

        const handleMouseUp = () => {
          const selectionRect = selection.getBoundingClientRect();
          const icons = document.querySelectorAll("[data-icon-id]");
          const selectedIcons: string[] = [];

          icons.forEach((icon) => {
            const iconRect = icon.getBoundingClientRect();
            if (
              selectionRect.left < iconRect.right &&
              selectionRect.right > iconRect.left &&
              selectionRect.top < iconRect.bottom &&
              selectionRect.bottom > iconRect.top
            ) {
              const iconId = icon.getAttribute("data-icon-id");
              if (iconId) {
                selectedIcons.push(iconId);
              }
            }
          });

          setSelected(selectedIcons);
          desktopElement.removeChild(selection);
          desktopElement.removeEventListener("mousemove", handleMouseMove);
          desktopElement.removeEventListener("mouseup", handleMouseUp);
        };

        desktopElement.addEventListener("mousemove", handleMouseMove);
        desktopElement.addEventListener("mouseup", handleMouseUp);
      } else if (event.button === 2) {
        event.preventDefault();
        setContextMenuCoordinates({ x: event.clientX, y: event.clientY });
        setShowContextMenu(true);

        const handleClickOutside = () => {
          setShowContextMenu(false);
          window.removeEventListener("click", handleClickOutside);
        };
        window.addEventListener("click", handleClickOutside);

        return () => {
          window.removeEventListener("click", handleClickOutside);
        };
      }
    };

    window.addEventListener("mousedown", handleMouseDown);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
    };
  }, []);

  return (
    <div
      onClick={handleClickBackground}
      className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
    >
      <DesktopContextMenu
        show={showContextMenu}
        coordinates={contextMenuCoordinates}
      />
      <div
        className="grid grid-cols-auto-fit gap-4 w-full h-full p-4"
        style={{
          gridTemplateColumns: "repeat(auto-fit, 96px)",
          gridAutoRows: "96px",
        }}
      >
        <DesktopIcon
          onClick={(e) => {
            e.stopPropagation();
            handleClickIcon("chrome.exe");
          }}
          selected={selected.includes("chrome.exe")}
          id="chrome.exe"
          name="Chrome"
          icon="/images/chrome.webp"
          type="link"
          target="https://google.com"
        />

        <DesktopIcon
          onClick={(e) => {
            e.stopPropagation();
            handleClickIcon("f2v.dev");
          }}
          selected={selected.includes("f2v.dev")}
          id="f2v.dev"
          name="Portfolio"
          icon="/images/f2v.png"
          type="link"
          target="https://f2ville.dev"
        />

        <DesktopIcon
          onClick={(e) => {
            e.stopPropagation();
            handleClickIcon("cmd.exe");
          }}
          selected={selected.includes("cmd.exe")}
          id="cmd.exe"
          name="Terminal"
          icon="/images/terminal.png"
          type="component"
          target="https://google.com"
        />
      </div>
    </div>
  );
}
