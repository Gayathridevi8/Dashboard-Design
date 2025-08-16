"use client";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/Avatar";
import BellIcon from "../assets/BellIcon";
import DownArrow from "../assets/DownArrow";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <BellIcon />
          </button>

          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-900">
              John France
            </span>
            <Avatar className="w-8 h-8">
              <AvatarImage src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" />
              <AvatarFallback>JF</AvatarFallback>
            </Avatar>

            <DownArrow />
          </div>
        </div>
      </div>
    </header>
  );
}
