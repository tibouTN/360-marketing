import React from "react";

export default function StatCard({ title, value, subtext, icon }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-gray-400">{title}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
          {subtext && <div className="text-sm text-gray-500 mt-1">{subtext}</div>}
        </div>
        <div className="ml-4">{icon}</div>
      </div>
    </div>
  );
}
