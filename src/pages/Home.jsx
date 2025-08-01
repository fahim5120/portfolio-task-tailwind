import React from 'react'
function Home() {
  return (
    <div className="w-full min-h-screen bg-white flex items-center justify-center px-6 py-12" id='home'>
      <div className="max-w-4xl w-full grid md:grid-cols-2 items-center gap-10">
     
        <div>
          <h2 className="text-sm text-gray-500 mb-2">Hi 👋</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">I'm Fahim</h3>
          <h4 className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
            I'm a passionate <span className="font-semibold text-indigo-600">MERN stack Developer</span>,
            specializing in building full-stack web applications using MongoDB, Express.js, React, and Node.js.
            I love turning ideas into interactive, user-friendly digital experiences.
          </h4>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300">
            Download CV
          </button>
        </div>

      
        <div className="flex justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCpY5LtQ47cqncKMYWucFP41NtJvXU06-tnQ&s" // Replace with your image path
            alt="my-pic"
            className="w-64 h-64 rounded-full object-cover shadow-lg border-4 border-indigo-200"
          />
        </div>
      </div>
    </div>
  );
}

export default Home
