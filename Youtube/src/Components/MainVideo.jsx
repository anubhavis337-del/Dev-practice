// import React from "react";

// const MainVideo = ({ mainVideo,selectedVideo}) => {
//   // console.log(mainVideo)
//   const id = mainVideo?.id?.videoId;
//   return (
//     <div className="bg-white rounded-xl shadow-md p-4">
//       <div className="w-full aspect-video rounded-xl overflow-hidden">
//         <iframe
//           className="w-full h-full"
//           src={`https://www.youtube.com/embed/${id}`}
//           title="Main Video"
//           allowFullScreen
//         ></iframe>
//       </div>

//       {/* <div>
//           <img
//           src="https://images.pexels.com/photos/14774085/pexels-photo-14774085.jpeg"></img>
//         </div>
//       </div> */}

//       <h1 className="text-2xl font-bold mt-5 text-gray-900">
//         {mainVideo?.snippet?.title}
//       </h1>

//       <div className="flex justify-between items-center mt-4">
//         <div>
//           <h3 className="font-semibold">Creative Channel</h3>
//           <p className="text-gray-500 text-sm">1.2M subscribers</p>
//         </div>

//         <button className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700">
//           Subscribe
//         </button>
//       </div>

//       <p className="bg-gray-100 p-4 rounded-xl mt-5 text-gray-600">
//         Welcome to this amazing video experience. Enjoy watching!
//       </p>
//     </div>
//   );
// };

// export default MainVideo;
import React from "react";

const MainVideo = ({ mainVideo, selectedVideo }) => {

  // Selected video available ho to use karo,
  // otherwise default mainVideo use hoga.
  const currentVideo = selectedVideo || mainVideo;

  const id = currentVideo?.id?.videoId;

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <div className="w-full aspect-video rounded-xl overflow-hidden">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${id}`}
          title="Main Video"
          allowFullScreen
        ></iframe>
      </div>

      <h1 className="text-2xl font-bold mt-5 text-gray-900">
        {currentVideo?.snippet?.title}
      </h1>

      <div className="flex justify-between items-center mt-4">
        <div>
          <h3 className="font-semibold">Creative Channel</h3>
          <p className="text-gray-500 text-sm">1.2M subscribers</p>
        </div>

        <button className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700">
          Subscribe
        </button>
      </div>

      <p className="bg-gray-100 p-4 rounded-xl mt-5 text-gray-600">
        Welcome to this amazing video experience. Enjoy watching!
      </p>
    </div>
  );
};

export default MainVideo;