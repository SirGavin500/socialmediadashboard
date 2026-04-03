"use client";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

export default function DashboardCard({ type, username, count, change }: any) {
  const config: any = {
    facebook: {
      icon: <FaFacebookF className="text-[#198FF5]" />,
      color: "bg-[#198FF5]",
      label: "Followers",
    },
    twitter: {
      icon: <FaTwitter className="text-[#1DA1F2]" />,
      color: "bg-[#1DA1F2]",
      label: "Followers",
    },
    instagram: {
      icon: <FaInstagram className="text-pink-400" />,
      color: "bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600",
      label: "Followers",
    },
    youtube: {
      icon: <FaYoutube className="text-[#FF0000]" />,
      color: "bg-[#FF0000]",
      label: "Subscribers",
    },
  };

  const item = config[type];

  return (
    <div className="rounded-xl overflow-hidden bg-white dark:bg-[#252B43] hover:-translate-y-1 hover:shadow-lg transition-all">

      <div className={`h-1 ${item.color}`} />

      <div className="p-6 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-[#8B97C6] text-sm">
          {item.icon}
          <span>{username}</span>
        </div>

        <h2 className="text-5xl font-bold mt-4 tracking-tight">
          {count.toLocaleString()}
        </h2>

        <p className="uppercase text-[11px] tracking-[5px] text-gray-700 dark:text-[#8B97C6] mt-1">
          {item.label}
        </p>

        <p className={`flex items-center justify-center gap-1 text-sm mt-4 font-semibold ${change >= 0 ? "text-[#1DB489]" : "text-[#DC414C]"}`}>
          {change >= 0 ? <FaArrowUp size={10} /> : <FaArrowDown size={10} />}
          {Math.abs(change)} Today
        </p>
      </div>
    </div>
  );
}