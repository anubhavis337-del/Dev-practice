import React from "react";

const VideoList = ({videos,}) => {
  // const videos = Array(5).fill();
  // console.log(videos)
  // console.log(playVideo)
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h2 className="text-xl font-bold mb-5">Recommended Videos</h2>

      <div className="flex flex-col gap-5">
        {videos.map((videos, index) => (
          <div key={index} className="flex gap-3 cursor-pointer">
            <img
              src={videos.snippet.thumbnails.default.url}
              alt={videos.snippet.title}
              className="w-36 h-24 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-sm"></h3>
               {videos.snippet.title}
             

              <p className="text-gray-500 text-xs mt-2"></p>
                {videos.snippet.channelTitle}
             
             
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoList;
