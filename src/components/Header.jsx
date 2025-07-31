import React from 'react'

function Header() {
    return (
        <header className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 shadow-lg p-6 md:p-8  border-b-4 border-white">
            <div className="text-center">
                <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide drop-shadow-lg">
                    My  Portfolio
                </h1>
                <p className="text-sm md:text-lg text-white/80 mt-2 font-medium italic">
                    Showcasing skills & projects
                </p>
            </div>
        </header>
    )
}

export default Header
