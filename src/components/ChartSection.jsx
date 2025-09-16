import React from "react";
import { Download } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ChartSection = ({ data }) => {
  return (
    <div className="flex-1 bg-white p-6 rounded-2xl shadow-md">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#94a3b8" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="flex justify-center mt-6">
        <button className="rounded-xl flex items-center gap-2 px-6 py-2 bg-gray-200 hover:bg-gray-300">
          <Download className="w-4 h-4" /> Download
        </button>
      </div>
    </div>
  );
};

export default ChartSection;
