"use client";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";

export default function OverviewCard({ title, value, change }: any) {
  const icons: any = {
    "Page Views": <FaFacebookF className="text-[#198FF5]" />,
    Likes: <FaFacebookF className="text-[#198FF5]" />,
    "Profile Views": <FaInstagram className="text-pink-400" />,
    Retweets: <FaTwitter className="text-[#1DA1F2]" />,
    "Total Views": <FaYoutube className="text-[#FF0000]" />,
  };

  return (
    <div className="bg-white dark:bg-[#252B43] rounded-md p-6 flex justify-between items-center hover:-translate-y-1 hover:shadow-lg transition-all">

      <div>
        <p className="text-sm text-gray-700 dark:text-[#8B97C6]">{title}</p>
        <h3 className="text-3xl font-bold mt-4">{value.toLocaleString()}</h3>
      </div>

      <div className="flex flex-col items-end gap-10">
        {icons[title]}
        <p className={`flex items-center gap-1 text-sm font-semibold ${change >= 0 ? "text-[#1DB489]" : "text-[#DC414C]"}`}>
          {change >= 0 ? <FaArrowUp size={10} /> : <FaArrowDown size={10} />}
          {Math.abs(change)}%
        </p>
      </div>
    </div>
  );
}