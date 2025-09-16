import React from "react";

const Sidebar = ({ items }) => {
  return (
    <div className="flex flex-col gap-4 p-4 bg-gray-100 rounded-2xl shadow-md">
      {items.map((item, i) => (
        <button
          key={i}
          className="rounded-xl w-40 bg-white shadow-sm py-2 hover:bg-gray-200"
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
