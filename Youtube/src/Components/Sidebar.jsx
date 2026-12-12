
import React from "react";

const Sidebar = () => {
  return (
    <div className="w-60 min-h-screen bg-white border-r border-gray-200 p-5">

      <ul className="flex flex-col gap-3">

        <li className="flex items-center gap-5 bg-gray-100 rounded-xl p-3 font-semibold cursor-pointer">
          <span>🏠</span> Home
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>🎬</span> Shorts
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>📺</span> Subscriptions
        </li>

        <hr className="my-2 border-gray-200" />

        <h2 className="font-bold text-lg px-3">You</h2>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>👤</span> Your Channel
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>🕘</span> History
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>📂</span> Playlists
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>▶️</span> Your Videos
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>⏰</span> Watch Later
        </li>

        <li className="flex items-center gap-5 p-3 hover:bg-gray-100 rounded-xl cursor-pointer">
          <span>👍</span> Liked Videos
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;
