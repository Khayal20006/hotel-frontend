import React from "react";

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-[70vh] bg-gray-900">
      <div className="relative w-20 h-20">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-cyan-400 rounded-full animate-spin"></div>
        <div className="absolute top-2 left-2 w-[72px] h-[72px] border-4 border-transparent border-t-cyan-200 rounded-full animate-spin-slow"></div>
        <div className="absolute top-4 left-4 w-[56px] h-[56px] border-4 border-transparent border-t-cyan-500 rounded-full animate-spin-reverse"></div>
      </div>
      <span className="ml-5 text-cyan-300 text-xl font-semibold tracking-wider animate-pulse">
        Yüklənir...
      </span>
    </div>
  );
};

export default Loader;
