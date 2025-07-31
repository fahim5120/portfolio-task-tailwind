import React from 'react'

function Navbar() {
  return (
    <div className="w-full">
        <nav className='bg-gray-600 text-white p-4 flex justify-between'>
            <h1 className='text-xl font-bold'>Fahim</h1>

            <ul className='flex gap-5'>
                <li><a href="" className='hover:text-yellow-400'>Home</a></li>
                <li><a href="" className='hover:text-yellow-400'>About</a></li>
                <li><a href="" className='hover:text-yellow-400'>Project</a></li>
                <li><a href="" className='hover:text-yellow-400'>Skills</a></li>
                <li><a href="" className='hover:text-yellow-400'>Testimonial</a></li>
                <li><a href="" className='hover:text-yellow-400'>Contact</a></li>  
            </ul>
        </nav>
    </div>
  )
}

export default Navbar;
