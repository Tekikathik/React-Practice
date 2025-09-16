import React from "react";
import { Download, Search } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Demo = () => {
  const sidebarItems = [
    "Overall",
    "FSD ReactNative",
    "FSD Flutter",
    "Data Analyst",
    "Aws Cloud",
    "ServiceNow",
  ];

  const filterItems = [
    "Coding Problem",
    "Contest Rating",
    "Highest Contest Rating",
  ];

  const chartData = [
    { name: "A", value: 30 },
    { name: "B", value: 60 },
    { name: "C", value: 80 },
    { name: "D", value: 100 },
  ];

  const rankingUsers = ["User-1", "User-1", "User-1", "User-1", "User-1"];

  return (
    <div className="flex p-6 gap-6">
      {/* Sidebar */}
      <div className="flex flex-col gap-4 p-4 bg-gray-100 rounded-2xl shadow-md">
        {sidebarItems.map((item, i) => (
          <button
            key={i}
            className="rounded-xl w-40 bg-white shadow-sm py-2 hover:bg-gray-200"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Filter Buttons */}
        <div className="flex gap-4 justify-center mb-6">
          {filterItems.map((filter, i) => (
            <button
              key={i}
              className="rounded-full px-6 py-2 bg-gray-200 hover:bg-gray-300"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl shadow-md">
            <Search className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">Search</span>
          </div>
          <button className="rounded-xl px-6 py-2 bg-gray-200 hover:bg-gray-300">
            Search
          </button>
        </div>

        {/* Chart + Ranking */}
        <div className="flex gap-6">
          {/* Chart Section */}
          <div className="flex-1 bg-white p-6 rounded-2xl shadow-md">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#94a3b8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            {/* Download Button */}
            <div className="flex justify-center mt-6">
              <button className="rounded-xl flex items-center gap-2 px-6 py-2 bg-gray-200 hover:bg-gray-300">
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </div>

          {/* Ranking Section */}
          <div className="p-4 w-56 bg-white rounded-2xl shadow-md">
            <h2 className="font-bold text-lg mb-4 text-center">Ranking</h2>
            <div className="flex flex-col gap-2">
              {rankingUsers.map((user, i) => (
                <div
                  key={i}
                  className="p-2 bg-gray-100 rounded-lg text-center shadow-sm"
                >
                  {user}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;
