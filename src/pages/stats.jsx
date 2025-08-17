import React, { useState } from "react";
import { 
  PhoneIcon,
  CalendarIcon,
  ChartBarIcon,
  UserPlusIcon,
  DocumentTextIcon,
  PlusIcon
} from "@heroicons/react/24/outline";

export default function Stats() {
  const [timeFilter, setTimeFilter] = useState("week");

  const kpiCards = [
    {
      title: "TODAY'S CALLS",
      value: "9",
      subtext: "59 this week",
      icon: <PhoneIcon className="w-8 h-8 text-red-500" />,
      color: "red"
    },
    {
      title: "MEETINGS",
      value: "13",
      subtext: "6 pending",
      icon: <CalendarIcon className="w-8 h-8 text-orange-500" />,
      color: "orange"
    },
    {
      title: "CONVERSION RATE",
      value: "35%",
      subtext: "",
      icon: <ChartBarIcon className="w-8 h-8 text-blue-500" />,
      color: "blue",
      progress: 35
    },
    {
      title: "NEW CLIENTS",
      value: "2",
      subtext: "33 total",
      icon: <UserPlusIcon className="w-8 h-8 text-green-500" />,
      color: "green"
    }
  ];

  const callOutcomes = [
    { result: "Meetings Set", count: 38, percentage: 35, color: "green" },
    { result: "No Response", count: 35, percentage: 32, color: "red" },
    { result: "Interested", count: 37, percentage: 33, color: "blue" }
  ];

  const quickActions = [
    {
      title: "Log New Call",
      icon: <PhoneIcon className="w-5 h-5" />,
      color: "green",
      action: () => console.log("Log New Call")
    },
    {
      title: "Schedule Meeting",
      icon: <CalendarIcon className="w-5 h-5" />,
      color: "orange",
      action: () => console.log("Schedule Meeting")
    },
    {
      title: "Create Contract",
      icon: <DocumentTextIcon className="w-5 h-5" />,
      color: "blue",
      action: () => console.log("Create Contract")
    },
    {
      title: "Add New Client",
      icon: <UserPlusIcon className="w-5 h-5" />,
      color: "red",
      action: () => console.log("Add New Client")
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-blue-100 p-6 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">JD</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">John Doe's Dashboard</h1>
              <p className="text-gray-600">Updated in real-time</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeFilter("today")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeFilter === "today"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setTimeFilter("week")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeFilter === "week"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              This Week
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                  {card.subtext && (
                    <p className="text-sm text-gray-500 mt-1">{card.subtext}</p>
                  )}
                </div>
                {card.progress && (
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${card.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex-shrink-0">
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Outcomes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Call Outcomes</h2>
          <div className="space-y-4">
            {callOutcomes.map((outcome, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900">{outcome.result}</span>
                  <span className="text-sm text-gray-500">{outcome.count}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        outcome.color === "green" ? "bg-green-500" :
                        outcome.color === "red" ? "bg-red-500" : "bg-blue-500"
                      }`}
                      style={{ width: `${outcome.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 w-8">{outcome.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <button className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
              <PlusIcon className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white font-medium transition-colors ${
                  action.color === "green" ? "bg-green-500 hover:bg-green-600" :
                  action.color === "orange" ? "bg-orange-500 hover:bg-orange-600" :
                  action.color === "blue" ? "bg-blue-500 hover:bg-blue-600" :
                  "bg-red-500 hover:bg-red-600"
                }`}
              >
                {action.icon}
                <span>{action.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 