import React from "react";

const VideoList = ({videos, playVideo}) => {
  // const videos = Array(5).fill();
  // console.log(videos)
  // console.log(playVideo)
  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h2 className="text-xl font-bold mb-5">Recommended Videos</h2>

      <div className="flex flex-col gap-5">
        {videos.map((video, index) => (
          <div key={index} className="flex gap-3 cursor-pointer"
          onClick={()=> playVideo(video)}>
            <img
              src={video.snippet.thumbnails.default.url}
              alt={video.snippet.title}
              className="w-36 h-24 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-sm"></h3>
               {video.snippet.title}
             

              <p className="text-gray-500 text-xs mt-2"></p>
                {video.snippet.channelTitle}
             
             
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoList;
