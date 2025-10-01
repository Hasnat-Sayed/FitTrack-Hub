import React from 'react';

const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-gray-800 via-slate-700 to-gray-900 text-white py-20 mx-4 text-center rounded-3xl shadow-lg">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to <span className="text-white">FitTrack Hub</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-6">
          Your all-in-one platform to manage memberships, monitor gym performance, and stay on track with your fitness goals
        </p>
        <button className="bg-slate-500 hover:bg-slate-400 text-white font-semibold px-6 py-3 rounded-xl transition duration-300">
          View Membership Insights
        </button>
      </div>
    </div>
  );
};




export default Banner;