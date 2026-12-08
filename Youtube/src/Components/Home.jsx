import React from "react";
const Home = () => {
  return (
    <div className="min-h-screen w-full bg-gray-700 text-white ">
      <section className="flex flex-row gap-6 items-start mt-5">
        <div className="flex flex-col flex-1  gap-5">
          <div className="h-100 w-200  bg-white">
            <h1>This is main video</h1>
          </div>
          <div className="h-60 w-200 bg-white text-black ">
            <h1>this is description</h1>
          </div>
        </div>

        <div className=" w-100 shrink-0 bg-white ">
          <h1>classlist</h1>
        </div>
      </section>
    </div>
  );
};
export default Home;
