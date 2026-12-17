import { useState, useEffect } from "react";

import Home from "./Components/Home";
import MainVideo from "./Components/MainVideo";
import SearchBar from "./Components/SearchBar";
import List from "./Components/List";
import Sidebar from "./Components/Sidebar";
import { youtube } from "./api/youtube";

function App() {
  const [mainVideo, setMainVideo] = useState(null);
  const [list, setList] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  async function fetchData(query) {
    const response = await youtube.get("search", {
      params: {
        part: "snippet",
        maxResults: 5,
        key: "AIzaSyB2-l1cfwkpITGtI-13UuGGktrNtD9P-Cs",
        q: query,
      },
    });

    //  console.log(response);
    // console.log(response.data.items[0]);
    setMainVideo(response.data.items[0]);
    setList(response.data.items);
  }
  useEffect(() => {
    fetchData("brown rang");
  }, []);

  function playVideo(video) {
    setSelectedVideo(video);
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Top Search Bar */}
      <SearchBar fetchData={fetchData} />

      <div className="flex">
        {/* Left Sidebar */}
        {/* <Sidebar /> */}

        {/* Main Content */}
        <div className="flex-1 p-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Main Video */}
            <div className="lg:col-span-2">
              <MainVideo mainVideo={mainVideo} selectedVideo={selectedVideo} />
            </div>

            {/* Video List */}
            <div>
              <List videos={list} playVideo={playVideo} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );A
}

export default App;
