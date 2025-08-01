import React from 'react'





function About() {
  return (
    <section id='about'>
      <div className="w-full min-h-screen bg-gray-50 px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-12">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
            About Me
          </h1>

          {/* Row 1:Education Image and My Studies */}
          <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-lg shadow-md">
            <div className="md:w-1/2">
              <img
                src="https://img.freepik.com/free-photo/book-with-green-board-background_1150-3837.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Education"
                className="w-full h-60 object-cover rounded-md shadow"
              />
            </div>
            <div className="md:w-1/2 space-y-4">
              <h2 className="text-2xl font-semibold text-indigo-700">My Studies</h2>
              <div>
                <h3 className="text-lg font-medium text-gray-700">Degree & PG</h3>
                <p className="text-gray-600">Calicut University</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-700">+1 and +2</h3>
                <p className="text-gray-600">Markaz Malik Deenar, Parappalli</p>
              </div>
            </div>
          </div>

          {/* Row 2: Profile Image and Personal Details */}
          <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-lg shadow-md">
            <div className="md:w-1/2">
              <img
                src="https://engageduniversity.blogs.wesleyan.edu/files/2014/11/Personal-Brand.jpg"
                alt="Profile"
                className="w-full h-60 object-cover rounded-md shadow"
              />
            </div>
            <div className="md:w-1/2 space-y-4">
              <h2 className="text-2xl font-semibold text-indigo-700">Personal Details</h2>
              <div>
                <h3 className="text-lg font-medium text-gray-700">Name</h3>
                <p className="text-gray-600">Mohammed Fahim T</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-700">E-mail</h3>
                <p className="text-gray-600">muhdfahim786@gmail.com</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-700">Place</h3>
                <p className="text-gray-600">Malappuram</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About


