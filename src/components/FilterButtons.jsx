import React from "react";

const FilterButtons = ({ filters }) => {
  return (
    <div className="flex gap-4 justify-center mb-6">
      {filters.map((filter, i) => (
        <button
          key={i}
          className="rounded-full px-6 py-2 bg-gray-200 hover:bg-gray-300"
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
