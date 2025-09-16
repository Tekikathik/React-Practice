import React from "react";

const Ranking = ({ users }) => {
  return (
    <div className="p-4 w-56 bg-white rounded-2xl shadow-md">
      <h2 className="font-bold text-lg mb-4 text-center">Ranking</h2>
      <div className="flex flex-col gap-2">
        {users.map((user, i) => (
          <div
            key={i}
            className="p-2 bg-gray-100 rounded-lg text-center shadow-sm"
          >
            {user}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ranking;
