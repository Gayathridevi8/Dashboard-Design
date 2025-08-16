"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import DashboardIcon from "../assets/DashboardIcon";
import ChatIcon from "../assets/ChatIcon";
import TasksIcon from "../assets/TasksIcon";
import SchedulesIcon from "../assets/SchedulesIcon";
import PhotosIcon from "../assets/PhotosIcon";
import ImportantIcon from "../assets/ImportantIcon";
import PinnedIcon from "../assets/PinnedIcon";
import RecordingsIcon from "../assets/RecordingsIcon";
import SavedIcon from "../assets/SavedIcon";
import { Logo } from "../assets/Logo";

const menuItems = [
  {
    icon: <DashboardIcon />,
    label: "Dashboard",
    hasSubmenu: false,
    active: true,
  },
  { icon: <ChatIcon />, label: "Chat", hasSubmenu: false },
  {
    icon: <TasksIcon />,
    label: "Tasks",
    hasSubmenu: true,
    submenuItems: [
      { icon: <ImportantIcon />, label: "Important" },
      { icon: <PinnedIcon />, label: "Pinned" },
      { icon: <RecordingsIcon />, label: "Recordings" },
      { icon: <SavedIcon />, label: "Saved Items" },
    ],
  },
  { icon: <SchedulesIcon />, label: "Schedules", hasSubmenu: false },
  { icon: <PhotosIcon />, label: "Images", hasSubmenu: false },
];

export default function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<{
    [key: string]: boolean;
  }>({
    Tasks: true,
  });

  const toggleSubmenu = (label: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <Logo />
        </div>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => item.hasSubmenu && toggleSubmenu(item.label)}
                className={`
                  w-full flex items-center justify-between px-3 py-2.5 text-left rounded-lg transition-colors
                  ${
                    item.active
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }
                 ${item.hasSubmenu ? "cursor-pointer" : ""}`}
              >
                <div className="flex items-center space-x-3">
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.hasSubmenu &&
                  (expandedItems[item.label] ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  ))}
              </button>

              {item.hasSubmenu &&
                expandedItems[item.label] &&
                item.submenuItems && (
                  <ul className="mt-1 ml-8 space-y-1">
                    {item.submenuItems.map((subItem, subIndex) => (
                      <li key={subIndex}>
                        <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                          {subItem.icon}
                          <span className="font-medium">{subItem.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
