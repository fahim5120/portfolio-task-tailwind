import React from 'react'

function Footer() {
  return (
    <div>
      <footer className='bg-gray-800 text-white text-center py-6 '>
         <p>&copy; {new Date().getFullYear()} Fahim . All rights reserved. </p>
      </footer>
    </div>
  )
}

export default Footer