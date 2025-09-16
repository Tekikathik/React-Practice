import React from "react";
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="flex items-center justify-center gap-4 mb-6">
      <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl shadow-md">
        <Search className="w-4 h-4 text-gray-500" />
        <span className="text-gray-600">Search</span>
      </div>
      <button className="rounded-xl px-6 py-2 bg-gray-200 hover:bg-gray-300">
        Search
      </button>
    </div>
  );
};

export default SearchBar;
