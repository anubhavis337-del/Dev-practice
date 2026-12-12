import React from "react";

const VideoList = ({videos}) => {
  // const videos = Array(5).fill();
  console.log(videos)
  

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <h2 className="text-xl font-bold mb-5">Recommended Videos</h2>

      <div className="flex flex-col gap-5">
        {videos.map((video, index) => (
          <div key={index} className="flex gap-3 cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1795423015296-d39032e7082f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              //   alt={video.title}
              className="w-36 h-24 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-sm"></h3>
               
                {videos.title}
             

              <p className="text-gray-500 text-xs mt-2"></p>
                {videos.channel}
                <h1>Lorem ipsum dolor sit.</h1>
             
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoList;
