"use client";

import ThemeToggle from "./ThemeToggle";

export default function Header({ total }: { total: number }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between">

      <div>
        <h1 className="text-3xl font-bold text-black dark:text-white">
          Social Media Dashboard
        </h1>
        <p className="text-sm text-gray-700 dark:text-[#8B97C6] mt-1">
          Total Followers: {total.toLocaleString()}
        </p>
      </div>

      <div className="flex items-center justify-between mt-6 md:mt-0 gap-4 border-t md:border-none pt-4 md:pt-0 border-gray-700">
        <span className="text-sm text-gray-700 dark:text-[#8B97C6]">
          Dark Mode
        </span>
        <ThemeToggle />
      </div>

    </div>
  );
}