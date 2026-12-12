
import React from "react";

const VideoList = () => {
    const videos = Array(5).fill();
    console.log(videos);

//   const videos = [
//     {
//       title: "Learn React JS in 30 Minutes",
//       channel: "Code Academy",
//       image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500"
//     },
//     {
//       title: "Beautiful Nature Views",
//       channel: "Nature World",
//       image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500"
//     },
//     {
//       title: "Modern Web Development",
//       channel: "Web Dev",
//       image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500"
//     },
//     {
//       title: "Explore Amazing Places",
//       channel: "Travel Life",
//       image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500"
//     }
//   ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4">

      <h2 className="text-xl font-bold mb-5">
        Recommended Videos
      </h2> 

      <div className="flex flex-col gap-5">

        {videos.map((video, index) => (
          <div key={index} className="flex gap-3 cursor-pointer">

            <img
              src="https://images.unsplash.com/photo-1795423015296-d39032e7082f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            //   alt={video.title}
              className="w-36 h-24 object-cover rounded-lg"
            />

            <div>
              <h3 className="font-semibold text-sm">
                {/* {video.title} */}
              </h3>

              <p className="text-gray-500 text-xs mt-2">
                {/* {video.channel} */}
              </p>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default VideoList;
