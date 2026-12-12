
import React from "react";

const Searchbar = () => {
  return (
    <nav className="flex items-center justify-between bg-white shadow-md px-8 py-4">

      <h1 className="text-2xl font-bold text-red-600">
        ▶ YouTube
      </h1>

      <div className="flex w-1/2">
        <input
          type="text"
          placeholder="Search videos..."
          className="w-full border border-gray-300 px-5 py-2 rounded-l-full outline-none focus:border-blue-400"
        />

        <button className="bg-gray-100 px-6 border border-gray-300 rounded-r-full hover:bg-gray-200">
          🔍
        </button>
      </div>

      <div className="text-2xl cursor-pointer">
        👤
      </div>

    </nav>
  );
};

export default Searchbar;
