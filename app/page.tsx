"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import OverviewCard from "@/components/OverviewCard";
import { getDashboardData } from "@/lib/apifetch";
import DashboardCard from "@/components/Dashboard";

export default function Home() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    getDashboardData().then(setData);
  }, []);

  if (!data) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white dark:bg-[#1D2029] text-black dark:text-white">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#1D2029] text-black dark:text-white px-6 py-8 relative">

      {/* TOP BACKGROUND PANEL */}
      <div className="absolute top-0 left-0 w-full h-[250px] bg-blue-100 dark:bg-[#20222F] rounded-b-3xl -z-10" />

      <div className="max-w-5xl mx-auto">
        <Header total={data.totalFollowers} />

        {/* TOP CARDS */}
        <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.platforms.map((item: any, i: number) => (
            <DashboardCard
              key={i}
              type={item.name.toLowerCase()}
              username={item.username}
              count={item.followers}
              change={item.change}
            />
          ))}
        </section>

        {/* OVERVIEW */}
        <h2 className="mt-12 text-xl font-bold text-gray-700 dark:text-[#8B97C6]">
          Overview - Today
        </h2>

        <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.overview.map((item: any, i: number) => (
            <OverviewCard
              key={i}
              title={item.title}
              value={item.value}
              change={item.change}
            />
          ))}
        </section>
      </div>
    </main>
  );
}