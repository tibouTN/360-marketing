import React from "react";
import StatCard from "../components/statCard/statCard";
import RevenueChart from "../components/revenueChart/revenueChart";
import ClientsChart from "../components/clientChart/clientChart";
import { ArrowTrendingUpIcon, WalletIcon, UsersIcon } from "@heroicons/react/24/outline";

export default function Dashboard() {
  const stats = [
    { title: "Expenses", value: "12,345 TND", subtext: "↑ 5.2% Since last month", icon: <WalletIcon className="w-8 h-8 text-red-500 bg-red-100 p-1 rounded-full" /> },
    { title: "Total Earnings", value: "48,765 TND", subtext: "↑ 12.4% Since last quarter", icon: <ArrowTrendingUpIcon className="w-8 h-8 text-blue-500 bg-blue-100 p-1 rounded-full" /> },
    { title: "Cash Available", value: "23,890 TND", subtext: "↓ 2.1% Since last week", icon: <WalletIcon className="w-8 h-8 text-green-500 bg-green-100 p-1 rounded-full" /> },
    { title: "Clients", value: "1,234", subtext: "↑ 8.6% New this year", icon: <UsersIcon className="w-8 h-8 text-red-500 bg-red-100 p-1 rounded-full" /> },
  ];

  return (
    <div className="-mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="col-span-2 bg-white rounded-lg shadow p-4">
          <div className="mb-3 text-sm text-gray-400">PERFORMANCE</div>
          <h3 className="text-xl font-bold mb-4">Revenue</h3>
          <RevenueChart />
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <div className="mb-3 text-sm text-gray-400">PERFORMANCE</div>
          <h3 className="text-xl font-bold mb-4">Total Clients</h3>
          <ClientsChart />
        </div>
      </div>
    </div>
  );
}
