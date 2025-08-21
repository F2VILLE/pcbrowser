"use client";
import { useState } from "react";
import Program from "../Program";

export default function Terminal() {
  const [command, setCommand] = useState<string>("");
  const [history, setHistory] = useState<
    {
      command: string;
      output: string;
    }[]
  >([{ command: "Welcome to the terminal!", output: "" }]);
  const [user, setUser] = useState<string>("f2ville");
  const [path, setPath] = useState<string>("~");
  const handleCommandChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCommand(e.target.value);
  };
  const executeCommand = (cmd: string[]) => {
    // Simulate command execution and return output
    switch (cmd[0]) {
      case "ls":
        return "file1.txt\nfile2.txt\nfile3.txt";
      case "pwd":
        if (path === "~") {
          return "/home/" + user;
        }
        return path;
      case "echo Hello World":
        return "Hello World";
      case "whoami":
        return `${user}`;
      case "echo":
        return cmd.slice(1).join(" ");
      case "clear":
        setHistory([]);
        return "";
      case "neofetch":
        return `
Last login: Mon Feb 10 17:49:35 2025 from 127.0.0.1
              .,-:;//;:=,                   f2ville@mx
          . :H@@@MM@M#H/.,+%;,              ----------
       ,/X+ +M@@M@MM%=,-%HMMM@X/,           OS: Debian GNU/Linux 12 (bookworm) x86_64
     -+@MM; $M@@MH+-,;XMMMM@MMMM@+-         Host: Super Server (0123456789)
    ;@M@@M- XM@X;. -+XXXXXHHH@M@M#@/.       Kernel: Linux 6.1.0-30-amd64
  ,%MM@@MH ,@%=             .---=-=:=,.     Uptime: 39 days, 20 hours, 58 mins
  =@#@@@MX.,                -%HX$$%%%:;     Packages: 982 (dpkg)
 =-./@M@M$                   .;@MMMM@MM:    Shell: zsh 5.9
 X@/ -$MM/                    . +MM@@@M$    Terminal: /dev/pts/0
,@M@H: :@:                    . =X#@@@@-    CPU: Intel(R) Xeon(R) D-1541 (16) @ 2.70 GHz
,@@@MMX, .                    /H- ;@M@M=    GPU: ASPEED Technology, Inc. ASPEED Graphics Family
.H@@@@M@+,                    %MM+. %#$.    Memory: 9.65 GiB / 62.69 GiB (15%)
 /MMMM@MMH/.                  XM@MH; =;     Swap: 0 B / 2.00 GiB (0%)
  /%+%$XHH@$=              , .H@@@@MX,      Disk (/): 13.54 GiB / 7.21 TiB (0%) - ext4
   =----------.          -%H.,@@@@@MX,      Local IP (eno3): 54.36.105.87/24
   .%MM@@@HHHXX$$$%+- .:$MMX =M@@MM%.       Locale: C
     =XMMM@MM@MM#H;,-+HMM@M+ /MMMX=
       =%@M@M#@$-.=$@MM@@@M; %M%=
         ,:+$+-,/H#MMMMMMM@= =,
               =++%%%%+/:-.

                `;

      case "help":
        return "Available commands: ls, pwd, echo, whoami, clear, help";
      default:
        return `Command not found: ${cmd}`;
    }
  };
  const handleCommandSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const newCommand = command.split(/\s+/);
      if (newCommand) {
        const output = executeCommand(newCommand);
        setHistory((prev) => [...prev, { command, output }]);
      }
      setCommand("");
    } else if (e.key == "L" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  return (
    <Program
      name="Terminal"
      coordinates={{ x: 400, y: 100 }}
      size={{ width: 800, height: 600 }}
      fullscreen={false}
    >
      <pre
        onClick={(e) => {
          e.stopPropagation();
          const input = document.querySelector("input") as HTMLInputElement;
          input.focus();
        }}
        className="text-white text-xs font-mono overflow-auto h-full w-full p-2"
      >
        {history.map((item, index) => (
          <div key={index}>
            <code className="text-green-400">~$ {item.command}</code>
            <br />
            <code className="text-gray-300">{item.output}</code>
            <br />
          </div>
        ))}
        <code className="text-green-400">~$ </code>
        <input
          type="text"
          className="bg-transparent border-none outline-none text-gray-300"
          placeholder="Type here..."
          value={command}
          onChange={handleCommandChange}
          onKeyDown={handleCommandSubmit}
        />
      </pre>
    </Program>
  );
}
