import React from "react";
import {youtube} from "../api/youtube";
import { useState, useEffect } from "react";

const Searchbar = ({ fetchData }) => {

  const [search, setSearch] = useState("");
  // async function fetchData(query) {
  //   const response = await youtube.get("search", {
  //     params: {
  //       part: "snippet",
  //       maxResults: 5,
  //       key: "AIzaSyB2-l1cfwkpITGtI-13UuGGktrNtD9P-Cs",
  //       q: query,
  //     },
  //   });
  //   console.log(response);
  // }
  // useEffect(() => {
  //   fetchData( );
  // }, []);
  return (
    <form className="flex items-center justify-between bg-white shadow-md px-8 py-4" 
    onSubmit={(e) =>{ 
      e.preventDefault()
      fetchData(search)
    }}>
      <h1 className="text-2xl font-bold text-red-600">▶ YouTube</h1>

      <div className="flex w-1/2">
        <input
          type="text"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 px-5 py-2 rounded-l-full outline-none focus:border-blue-400"
        />

        <button cla ssName="bg-gray-100 px-6 border border-gray-300 rounded-r-full hover:bg-gray-200">
          🔍
        </button>
      </div>

      <div className="text-2xl cursor-pointer">👤</div>
    </form>
  );
};

export default Searchbar;
