import React from "react";
import Sidebar from "./Sidebar";
import FilterButtons from "./FilterButtons";
import SearchBar from "./SearchBar";
import ChartSection from "./ChartSection";
import Ranking from "./Ranking";

const Dashboard = () => {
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
      <Sidebar items={sidebarItems} />

      <div className="flex flex-col flex-1">
        <FilterButtons filters={filterItems} />
        <SearchBar />
        <div className="flex gap-6">
          <ChartSection data={chartData} />
          <Ranking users={rankingUsers} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
