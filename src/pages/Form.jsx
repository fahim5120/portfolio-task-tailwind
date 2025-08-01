import React from 'react'

function Form() {
  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10" id='contact'>
      <div className="max-w-xl w-full bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Contact Me</h2>
        <form className="space-y-6">
          
          {/* Name*/}
          <div>
            <label for="name" className=" block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Email*/}
          <div>
            <label for="email" className="block text-gray-700 font-medium mb-1">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder="your@example.com"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Mobile*/}
          <div>
            <label for="mobile" className="block text-gray-700 font-medium mb-1">Mobile</label>
            <input
              type="tel"
              id="mobile"
             className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Message*/}
          <div>
            <label for="message" className="block text-gray-700 font-medium mb-1">Message</label>
            <textarea
            id='message'
              rows="5"
              placeholder="Write your message..."
              className="w-full border border-gray-300 rounded-md px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
          </div>

          {/* Submit Button*/}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition duration-300"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default Form
